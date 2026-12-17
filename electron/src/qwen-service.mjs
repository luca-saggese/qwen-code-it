import { spawn } from 'node:child_process';

const DEFAULTS = {
  startupTimeoutMs: 30_000,
  shutdownGraceMs: 5_000,
  pollIntervalMs: 250,
  requestTimeoutMs: 2_000,
  listenLineRe: /qwen serve listening on http:\/\/127\.0\.0\.1:(\d+)/,
  webShellMarker: '<title>qwen code web chat</title>',
};

// Owned-daemon supervisor. The CLI is spawned in its own process group
// (detached), so shutdown signals the whole group, not just the leader.
// The ephemeral port is discovered from the child's own startup announcement
// (line-buffered, range-validated); readiness requires HTTP 200 with the
// WebShell-specific marker at the owned loopback URL.
class QwenService {
  constructor(options = {}) {
    this.opts = { ...DEFAULTS, ...options };
    // Injectable seams (tests only; production uses the defaults).
    this._spawn = options.spawnFn || defaultSpawn;
    this._fetch = options.fetchFn || ((url, init) => fetch(url, init));
    this._sleep =
      options.sleepFn || ((ms) => new Promise((r) => setTimeout(r, ms)));
    this._now = options.nowFn || Date.now;
    this._signal = options.signalFn || defaultSignal;
    this._groupAlive = options.groupAliveFn || defaultGroupAlive;
    this.child = null;
    this.ownedUrl = null;
    this.ownedPort = null;
    this._stopping = false;
    this._ready = false;
    this._spawnError = null;
    this._stopPromise = null;
  }

  // Resolves {url} once the owned daemon serves the WebShell; resolves null
  // when shutdown is requested during startup; rejects on spawn failure,
  // early exit, or readiness timeout.
  async start({ cliEntryPath, execPath, cwd, env = {} }) {
    if (this.child) throw new Error('QwenService already started');
    this._stopping = false;
    this._ready = false;
    this._spawnError = null;
    this._stopPromise = null;

    const child = this._spawn(
      execPath,
      [
        cliEntryPath,
        'serve',
        '--hostname',
        '127.0.0.1',
        '--port',
        '0',
        '--web',
      ],
      {
        cwd,
        env: { ...process.env, ...env },
        detached: true, // new process group: clean group shutdown
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    );
    this.child = child;

    // Asynchronous spawn failures (e.g. ENOENT) arrive via 'error'.
    child.on('error', (err) => {
      this._spawnError = err;
    });

    // Line-buffered port discovery: a startup line may span chunks.
    let stdoutBuf = '';
    let port = null;
    child.stdout.on('data', (chunk) => {
      stdoutBuf += String(chunk);
      let nl;
      while ((nl = stdoutBuf.indexOf('\n')) >= 0) {
        const line = stdoutBuf.slice(0, nl);
        stdoutBuf = stdoutBuf.slice(nl + 1);
        if (port === null) {
          const m = line.match(this.opts.listenLineRe);
          if (m) {
            const p = Number(m[1]);
            if (Number.isInteger(p) && p >= 1 && p <= 65535) port = p;
          }
        }
      }
      if (stdoutBuf.length > 65536) stdoutBuf = stdoutBuf.slice(-32768);
    });
    child.stderr.on('data', () => {}); // discard; failures surface via exit/error

    const unexpectedExit = (code, signal) => {
      if (this._ready && !this._stopping && this.opts.onUnexpectedExit) {
        this.opts.onUnexpectedExit(
          new Error(
            `daemon exited (code=${code ?? '-'} signal=${signal ?? '-'})`,
          ),
        );
      }
    };
    child.once('exit', unexpectedExit);

    const deadline = this._now() + this.opts.startupTimeoutMs;
    let ready = false;
    for (;;) {
      if (this._stopping) {
        await this.stop();
        return null; // cancelled by quit-during-startup
      }
      if (this._spawnError) {
        const msg = this._spawnError.message;
        await this.stop();
        throw new Error(`Qwen daemon failed to start: ${msg}`);
      }
      if (child.exitCode !== null || child.signalCode !== null) {
        const detail =
          child.exitCode !== null
            ? `code=${child.exitCode}`
            : `signal=${child.signalCode}`;
        await this.stop();
        throw new Error(`Qwen daemon exited before becoming ready (${detail})`);
      }
      if (this._now() > deadline) {
        await this.stop();
        throw new Error(
          'Qwen daemon did not become ready within the startup deadline',
        );
      }
      if (port !== null) {
        if (ready) {
          // Re-checked cancellation, spawn/exit state and deadline above before publishing.
          this._ready = true;
          this.ownedPort = port;
          this.ownedUrl = `http://127.0.0.1:${port}`;
          return { url: this.ownedUrl };
        }
        // Awaited probe; the next iteration re-checks state before publishing.
        ready = await this._checkReady(port);
      }
      await this._sleep(this.opts.pollIntervalMs);
    }
  }

  // Idempotent and concurrency-safe: every caller shares one in-flight
  // shutdown. Signals the whole owned process group (graceful first, bounded
  // forced fallback) and waits for group disappearance, not just leader exit.
  stop() {
    if (!this._stopPromise) this._stopPromise = this._doStop();
    return this._stopPromise;
  }

  async _doStop() {
    this._stopping = true;
    const child = this.child;
    this.child = null;
    if (!child || !child.pid) return; // nothing to signal (spawn failed / no pid)
    const gid = child.pid; // detached:true → child is the group leader
    this._signal('SIGTERM', child);
    let gone = await this._waitGroupGone(gid, this.opts.shutdownGraceMs);
    if (!gone) {
      this._signal('SIGKILL', child);
      gone = await this._waitGroupGone(gid, this.opts.shutdownGraceMs);
    }
    return gone;
  }

  async _waitGroupGone(gid, timeoutMs) {
    const deadline = this._now() + timeoutMs;
    while (this._groupAlive(gid)) {
      if (this._now() > deadline) return false;
      await this._sleep(this.opts.pollIntervalMs);
    }
    return true;
  }

  async _checkReady(port) {
    const controller = new AbortController();
    const timer = setTimeout(
      () => controller.abort(),
      this.opts.requestTimeoutMs,
    );
    try {
      const res = await this._fetch(`http://127.0.0.1:${port}/`, {
        signal: controller.signal,
        redirect: 'manual', // do not follow redirects to off-endpoint pages
      });
      if (!res || res.status !== 200) return false;
      const body = await res.text();
      return body.toLowerCase().includes(this.opts.webShellMarker);
    } catch {
      return false;
    } finally {
      clearTimeout(timer);
    }
  }
}

function defaultSpawn(execPath, args, options) {
  return spawn(execPath, args, options);
}

// Signal the whole process group when the child is a group leader; fall back
// to the child itself when group signaling is not available.
function defaultSignal(sig, child) {
  try {
    if (child.pid) process.kill(-child.pid, sig);
    else child.kill(sig);
  } catch {
    try {
      child.kill(sig);
    } catch {
      // already gone
    }
  }
}

// True while any process in the group exists (signal 0 = existence probe).
function defaultGroupAlive(gid) {
  try {
    process.kill(-gid, 0);
    return true;
  } catch (err) {
    return err && err.code === 'ESRCH' ? false : true;
  }
}

export { QwenService, DEFAULTS };
