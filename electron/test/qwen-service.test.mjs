import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { QwenService } from '../src/qwen-service.mjs';

// Minimal fake child: stdout/stderr are EventEmitters, signals are recorded.
class FakeChild extends EventEmitter {
  constructor(pid = 4242) {
    super();
    this.pid = pid;
    this.stdout = new EventEmitter();
    this.stderr = new EventEmitter();
    this.exitCode = null;
    this.signalCode = null;
    this.signalsSent = [];
  }
  emitExit(code = 0, signal = null) {
    this.exitCode = code;
    this.signalCode = signal;
    this.emit('exit', code, signal);
  }
}

const yieldSleep = () => new Promise((r) => setImmediate(r));
const advancingClock = (step = 1000) => {
  let t = 0;
  return () => (t += step);
};
const webShellHtml =
  '<!doctype html><html><head><title>Qwen Code Web chat</title></head><body><div id="root"></div></body></html>';
const okFetch = async () => ({ status: 200, text: async () => webShellHtml });

// Fake process-group liveness tracker for shutdown tests.
function makeGroup() {
  let alive = true;
  return {
    isAlive: () => alive,
    kill: () => {
      alive = false;
    },
  };
}

test('discovers the owned endpoint from the child startup announcement', async () => {
  const child = new FakeChild();
  const spawned = [];
  const svc = new QwenService({
    spawnFn: (execPath, args, opts) => {
      spawned.push({ execPath, args, opts });
      return child;
    },
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => false,
    signalFn: (sig, c) => {
      c.signalsSent.push(sig);
    },
  });
  const p = svc.start({
    cliEntryPath: '/app/cli-entry.js',
    execPath: '/app/electron',
    cwd: '/data',
  });
  setImmediate(() =>
    child.stdout.emit(
      'data',
      'qwen serve listening on http://127.0.0.1:53999 (mode=http-bridge)\n',
    ),
  );
  const result = await p;
  assert.strictEqual(result.url, 'http://127.0.0.1:53999');
  assert.strictEqual(spawned[0].args[1], 'serve');
  assert.ok(spawned[0].args.includes('--hostname'));
  assert.ok(spawned[0].args.includes('127.0.0.1'));
  assert.ok(spawned[0].args.includes('--port'));
  assert.ok(spawned[0].args.includes('0'));
  assert.ok(spawned[0].args.includes('--web'));
  assert.strictEqual(spawned[0].opts.detached, true);
  assert.strictEqual(spawned[0].opts.cwd, '/data');
});

test('readiness requires HTTP 200 with the WebShell marker before resolving', async () => {
  const child = new FakeChild();
  let calls = 0;
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: async () => {
      calls += 1;
      if (calls < 3) throw new Error('not ready yet');
      return { status: 200, text: async () => webShellHtml };
    },
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => false,
    signalFn: () => {},
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() =>
    child.stdout.emit(
      'data',
      'qwen serve listening on http://127.0.0.1:41000\n',
    ),
  );
  const result = await p;
  assert.strictEqual(result.url, 'http://127.0.0.1:41000');
  assert.ok(
    calls >= 3,
    `polled until WebShell marker was served (calls=${calls})`,
  );
});

test('rejects concisely when the daemon exits before becoming ready', async () => {
  const child = new FakeChild();
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => false,
    signalFn: (sig, c) => {
      c.signalsSent.push(sig);
    },
  });
  setImmediate(() => child.emitExit(1, null));
  await assert.rejects(
    svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' }),
    /exited before becoming ready/,
  );
});

test('rejects with a timeout when the daemon never announces its endpoint', async () => {
  const child = new FakeChild();
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => false,
    signalFn: (sig, c) => {
      c.signalsSent.push(sig);
    },
    startupTimeoutMs: 3000,
  });
  await assert.rejects(
    svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' }),
    /did not become ready/,
  );
  assert.ok(
    child.signalsSent.includes('SIGTERM'),
    'timeout cleans up the owned child',
  );
});

test('rejects concisely on an asynchronous spawn failure', async () => {
  const child = new FakeChild();
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => false,
    signalFn: (sig, c) => {
      c.signalsSent.push(sig);
    },
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() => child.emit('error', new Error('spawn ENOENT')));
  await assert.rejects(p, /failed to start/);
  assert.ok(
    child.signalsSent.includes('SIGTERM'),
    'spawn failure cleans up the owned child',
  );
});

test('discovers the port from an announcement split across stdout chunks', async () => {
  const child = new FakeChild();
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => false,
    signalFn: () => {},
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() => {
    child.stdout.emit('data', 'qwen serve listening on http://127.0.0.1:5');
    child.stdout.emit('data', '3999 (mode=http-bridge)\n');
  });
  const result = await p;
  assert.strictEqual(result.url, 'http://127.0.0.1:53999');
});

test('readiness rejects redirects, non-200, and missing WebShell marker', async () => {
  const child = new FakeChild();
  const responses = [
    { status: 302, text: async () => '' }, // redirect → not ready
    { status: 200, text: async () => '<!doctype html><html></html>' }, // no marker → not ready
    { status: 200, text: async () => webShellHtml }, // ready
  ];
  let i = 0;
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: async () => responses[Math.min(i++, responses.length - 1)],
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => false,
    signalFn: () => {},
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() =>
    child.stdout.emit(
      'data',
      'qwen serve listening on http://127.0.0.1:41500\n',
    ),
  );
  const result = await p;
  assert.strictEqual(result.url, 'http://127.0.0.1:41500');
  assert.ok(i >= 3, `probed until a valid WebShell response (probes=${i})`);
});

test('quit during startup cancels cleanly and stops the owned child', async () => {
  const child = new FakeChild();
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: async () => {
      throw new Error('not ready');
    },
    sleepFn: yieldSleep,
    nowFn: advancingClock(100),
    groupAliveFn: () => false,
    signalFn: (sig, c) => {
      c.signalsSent.push(sig);
    },
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() => svc.stop());
  const result = await p;
  assert.strictEqual(result, null, 'startup cancels to null on quit');
  assert.ok(
    child.signalsSent.includes('SIGTERM'),
    'owned child stopped on cancellation',
  );
});

test('graceful shutdown signals the group and stops on SIGTERM without escalation', async () => {
  const child = new FakeChild();
  const group = makeGroup();
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => group.isAlive(),
    signalFn: (sig, c) => {
      c.signalsSent.push(sig);
      if (sig === 'SIGTERM') {
        group.kill();
        c.emitExit(0, 'SIGTERM');
      }
    },
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() =>
    child.stdout.emit(
      'data',
      'qwen serve listening on http://127.0.0.1:42000\n',
    ),
  );
  await p;
  await svc.stop();
  assert.deepStrictEqual(child.signalsSent, ['SIGTERM']);
});

test('forced shutdown escalates to SIGKILL when the group survives SIGTERM', async () => {
  const child = new FakeChild();
  const group = makeGroup();
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => group.isAlive(),
    signalFn: (sig, c) => {
      c.signalsSent.push(sig);
      if (sig === 'SIGKILL') {
        group.kill();
        c.emitExit(null, 'SIGKILL');
      }
    },
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() =>
    child.stdout.emit(
      'data',
      'qwen serve listening on http://127.0.0.1:42001\n',
    ),
  );
  await p;
  await svc.stop();
  assert.deepStrictEqual(child.signalsSent, ['SIGTERM', 'SIGKILL']);
});

test('shutdown waits for the group, not just leader exit (helper survives leader)', async () => {
  const child = new FakeChild();
  const group = makeGroup(); // leader exits on SIGTERM but a helper keeps the group alive
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => group.isAlive(),
    signalFn: (sig, c) => {
      c.signalsSent.push(sig);
      if (sig === 'SIGTERM') c.emitExit(0, 'SIGTERM'); // leader gone, group still alive
      if (sig === 'SIGKILL') {
        group.kill();
        c.emitExit(null, 'SIGKILL');
      }
    },
    shutdownGraceMs: 3000,
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() =>
    child.stdout.emit(
      'data',
      'qwen serve listening on http://127.0.0.1:42003\n',
    ),
  );
  await p;
  await svc.stop();
  assert.deepStrictEqual(
    child.signalsSent,
    ['SIGTERM', 'SIGKILL'],
    'group escalation despite leader exit',
  );
});

test('concurrent stop() calls share one in-flight shutdown', async () => {
  const child = new FakeChild();
  const group = makeGroup();
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => group.isAlive(),
    signalFn: (sig, c) => {
      c.signalsSent.push(sig);
      if (sig === 'SIGTERM') {
        group.kill();
        c.emitExit(0, 'SIGTERM');
      }
    },
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() =>
    child.stdout.emit(
      'data',
      'qwen serve listening on http://127.0.0.1:42004\n',
    ),
  );
  await p;
  const first = svc.stop();
  const second = svc.stop();
  assert.strictEqual(first, second, 'same in-flight shutdown promise');
  await Promise.all([first, second]);
  assert.deepStrictEqual(
    child.signalsSent,
    ['SIGTERM'],
    'group signalled once',
  );
});

test('reports unexpected daemon exit after readiness', async () => {
  const child = new FakeChild();
  let unexpected = null;
  const svc = new QwenService({
    spawnFn: () => child,
    fetchFn: okFetch,
    sleepFn: yieldSleep,
    nowFn: advancingClock(),
    groupAliveFn: () => false,
    onUnexpectedExit: (err) => {
      unexpected = err;
    },
    signalFn: () => {},
  });
  const p = svc.start({ cliEntryPath: '/x', execPath: '/x', cwd: '/tmp' });
  setImmediate(() =>
    child.stdout.emit(
      'data',
      'qwen serve listening on http://127.0.0.1:42002\n',
    ),
  );
  await p;
  setImmediate(() => child.emitExit(137, 'SIGKILL'));
  await new Promise((r) => setTimeout(r, 10));
  assert.ok(unexpected, 'unexpected exit reported to the app');
  assert.match(unexpected.message, /exited/);
});
