import {
  app,
  autoUpdater,
  BrowserWindow,
  dialog,
  Menu,
  nativeTheme,
} from 'electron';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { QwenService } from './qwen-service.mjs';
import { createUpdates } from './updates.mjs';
import { applicationMenu } from './menu.mjs';

app.setName('Qwen Code');
nativeTheme.themeSource = 'system';

const PAGE_LOAD_TIMEOUT_MS = 15_000;

let installingUpdate = false;
let updates = null;
let service = null;
let win = null;
let ownedOrigin = null;
let shuttingDown = false; // shutdown requested (cleanup may still be running)
let quitInitiated = false; // cleanup kicked off → exit will follow
let shutdownPromise = null; // single awaited shutdown operation

// Bundled qwen runtime directory: dev tree in the project, unarchived
// resources when packaged.
function qwenRuntimeDir() {
  return app.isPackaged
    ? path.join(process.resourcesPath, 'qwen-runtime')
    : path.join(app.getAppPath(), 'runtime', 'qwen');
}

// Bundled CLI entry within the qwen runtime.
function cliEntryPath() {
  return path.join(qwenRuntimeDir(), 'cli.js');
}

// App-owned working directory for the CLI, independent of where the app was opened.
function appDataDir() {
  const dir = path.join(app.getPath('appData'), 'Qwen Code');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

// Discover the user's local qwen workspace so the owned daemon shares its
// sessions with the local CLI. Reads qwen state (QWEN_HOME, default ~/.qwen):
// 1) per-session workspace registry — most recent primaryWorkspace wins;
// 2) fallback: running daemon registrations. Returns null when nothing exists.
function discoverLocalWorkspace() {
  const qwenHome = process.env.QWEN_HOME || path.join(os.homedir(), '.qwen');
  const wsDir = path.join(qwenHome, 'daemon', 'workspaces');
  let best = null;
  try {
    for (const name of fs.readdirSync(wsDir)) {
      if (!name.endsWith('.json')) continue;
      const full = path.join(wsDir, name);
      let json;
      try {
        json = JSON.parse(fs.readFileSync(full, 'utf8'));
      } catch {
        continue;
      }
      if (!json.primaryWorkspace) continue;
      let mtime = 0;
      try {
        mtime = fs.statSync(full).mtimeMs;
      } catch {
        continue;
      }
      if (!best || mtime > best.mtime)
        best = { ws: json.primaryWorkspace, mtime };
    }
  } catch {
    // Older Qwen installations may only have daemon registrations.
  }
  if (best) return best.ws;

  const daemonDir = path.join(qwenHome, 'daemon');
  try {
    for (const name of fs.readdirSync(daemonDir)) {
      if (!/^daemon-.*\.json$/.test(name)) continue;
      let json;
      try {
        json = JSON.parse(fs.readFileSync(path.join(daemonDir, name), 'utf8'));
      } catch {
        continue;
      }
      const ws =
        json.primaryWorkspace ||
        (Array.isArray(json.workspaces) && json.workspaces[0]);
      if (ws) return ws;
    }
  } catch {
    return null;
  }
  return null;
}

// Workspace for the owned daemon: prefer the discovered local workspace,
// fall back to the app's own directory.
function resolveWorkspace() {
  const discovered = discoverLocalWorkspace();
  if (discovered && fs.existsSync(discovered)) return discovered;
  return appDataDir();
}

function isOwnedUrl(url) {
  try {
    return new URL(url).origin === ownedOrigin;
  } catch {
    return false;
  }
}

// One idempotent, awaited shutdown shared by every quit path.
function shutdown() {
  shuttingDown = true;
  if (!shutdownPromise) {
    shutdownPromise = (async () => {
      try {
        if (service) await service.stop();
      } catch {
        // cleanup is best-effort; still allow the app to exit
      }
    })();
  }
  return shutdownPromise;
}

function showDialog(options) {
  const config = { title: 'Qwen Code', ...options };
  return win && !win.isDestroyed()
    ? dialog.showMessageBox(win, config)
    : dialog.showMessageBox(config);
}

async function startApp() {
  updates = createUpdates({
    app,
    updater: autoUpdater,
    showDialog,
    isQuitting: () => shuttingDown,
    installAndRestart: async () => {
      await shutdown();
      installingUpdate = true;
      autoUpdater.quitAndInstall();
    },
  });
  Menu.setApplicationMenu(
    Menu.buildFromTemplate(
      applicationMenu({
        app,
        showDialog,
        checkForUpdates: () => updates.check({ manual: true }),
      }),
    ),
  );
  service = new QwenService({
    onUnexpectedExit: (err) => {
      if (quitInitiated) return;
      if (win && !win.isDestroyed()) {
        win.close();
        win = null;
      }
      dialog.showErrorBox(
        'Qwen Code',
        `The Qwen daemon stopped unexpectedly.\n${err.message}`,
      );
      app.quit(); // → before-quit → shutdown → exit
    },
  });

  let result;
  try {
    result = await service.start({
      cliEntryPath: cliEntryPath(),
      execPath: path.join(qwenRuntimeDir(), 'node', 'bin', 'node'),
      cwd: resolveWorkspace(),
    });
  } catch (err) {
    await shutdown();
    dialog.showErrorBox(
      'Qwen Code — startup failed',
      String(err.message || err),
    );
    app.quit();
    return;
  }

  // Quit was requested during startup: cleanup is already running, nothing to show.
  if (!result) {
    await shutdown();
    return;
  }

  ownedOrigin = new URL(result.url).origin;
  // Local reference: the load handlers must stay valid even after `win`
  // is nulled (close() emits 'closed' asynchronously).
  const loadWin = new BrowserWindow({
    width: 1280,
    height: 860,
    show: false, // shown only after the main frame loads on the owned origin
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#1e1e2e' : '#ffffff',
    title: 'Qwen Code',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
    },
  });
  win = loadWin;

  // Guards installed BEFORE the initial load: confine the window to the owned
  // origin (top-level navigation, redirects) and deny new windows/popups.
  loadWin.webContents.on('will-navigate', (event, url) => {
    if (!isOwnedUrl(url)) event.preventDefault();
  });
  loadWin.webContents.on('will-redirect', (event, url) => {
    if (!isOwnedUrl(url)) event.preventDefault();
  });
  loadWin.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error('WebShell page load timed out')),
        PAGE_LOAD_TIMEOUT_MS,
      );
      const cleanup = () => {
        clearTimeout(timer);
        // 'closed' fires after destruction: .webContents throws then.
        if (loadWin.isDestroyed()) return;
        loadWin.webContents.removeListener('did-finish-load', onFinish);
        loadWin.webContents.removeListener('dom-ready', onDomReady);
        loadWin.webContents.removeListener('did-fail-load', onFail);
        loadWin.removeListener('closed', onCancel);
      };
      const ready = () => {
        cleanup();
        resolve();
      };
      // Ready signals: did-finish-load (all resources) or dom-ready (DOM
      // parsed). dom-ready guarantees resolution even when the page's load
      // event is delayed by open SPA connections (polling, service worker).
      const onFinish = () => ready();
      const onDomReady = () => ready();
      const onFail = (_e, code, desc, url, isMainFrame) => {
        if (!isMainFrame) return;
        cleanup();
        reject(new Error(`WebShell load failed (${code}): ${desc}`));
      };
      // Window closed during shutdown → cancellation, not a failure.
      const onCancel = () => {
        cleanup();
        resolve();
      };
      loadWin.webContents.on('did-finish-load', onFinish);
      loadWin.webContents.once('dom-ready', onDomReady);
      loadWin.webContents.on('did-fail-load', onFail);
      loadWin.once('closed', onCancel);
      loadWin.loadURL(result.url).catch(reject);
    });
    // Confirm the final main-frame origin before showing.
    if (!loadWin.isDestroyed() && !isOwnedUrl(loadWin.webContents.getURL())) {
      throw new Error('WebShell navigated off the owned origin during load');
    }
  } catch (err) {
    if (!loadWin.isDestroyed()) {
      loadWin.close();
    }
    win = null;
    // If shutdown is already in progress, cleanup is handled by before-quit.
    if (!shuttingDown) {
      await shutdown();
      dialog.showErrorBox(
        'Qwen Code — startup failed',
        String(err.message || err),
      );
      app.quit();
    }
  }

  if (!loadWin.isDestroyed() && !shuttingDown) {
    loadWin.show();
    void updates.check().catch(console.error);
  }
}

app
  .whenReady()
  .then(startApp)
  .catch((err) => {
    dialog.showErrorBox(
      'Qwen Code — startup failed',
      String(err.message || err),
    );
    app.quit();
  });

app.on('window-all-closed', () => {
  if (!installingUpdate) app.quit();
});

// Signal-driven quit (e.g. `kill`): route through the same graceful path.
process.on('SIGTERM', () => app.quit());

app.on('before-quit', (event) => {
  if (installingUpdate) return;
  // Hold every quit path until daemon cleanup completes, then exit
  // deterministically (app.exit avoids recursive app.quit() stalling).
  event.preventDefault();
  if (quitInitiated) return; // cleanup already running; exit fires when it ends
  quitInitiated = true;
  shutdown().finally(() => app.exit(0));
});
