import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createUpdates, isNewerVersion } from '../src/updates.mjs';
import { applicationMenu } from '../src/menu.mjs';
import { releaseFeed } from '../scripts/release-feed.mjs';

const tick = () => new Promise((resolve) => setImmediate(resolve));
function fixture(options = {}) {
  const updater = new EventEmitter();
  const calls = [];
  const dialogs = [];
  const choices = [...(options.choices || [])];
  let quitting = false;
  let installs = 0;
  let fetches = 0;
  updater.setFeedURL = (value) => calls.push(value);
  updater.checkForUpdates = () => calls.push('download');
  const feed = releaseFeed({
    version: options.version || '0.30.4',
    arch: 'x64',
    zip: Buffer.from('signed archive'),
  });
  const app = {
    isPackaged: options.packaged ?? true,
    getVersion: () => '0.30.3',
  };
  const showDialog = async (value) => {
    dialogs.push(value);
    return { response: choices.shift() ?? 1 };
  };
  const updates = createUpdates({
    app,
    updater,
    showDialog,
    arch: 'x64',
    isQuitting: () => quitting,
    installAndRestart: async () => {
      installs++;
    },
    fetchFn: async (url) => {
      fetches++;
      assert.match(url, /releases\/latest\/download\/electron-mac-x64.json$/);
      if (options.error) throw new Error('offline');
      return {
        status: options.status || 200,
        ok: true,
        json: async () => options.feed || feed,
      };
    },
  });
  return {
    app,
    updates,
    updater,
    calls,
    dialogs,
    showDialog,
    get installs() {
      return installs;
    },
    get fetches() {
      return fetches;
    },
    quit() {
      quitting = true;
    },
  };
}

test('stable versions compare numerically without downgrades', () => {
  assert.equal(isNewerVersion('0.30.10', '0.30.9'), true);
  assert.equal(isNewerVersion('1.0.0', '0.99.99'), true);
  assert.equal(isNewerVersion('0.30.3', '0.30.3'), false);
  assert.equal(isNewerVersion('0.29.99', '0.30.3'), false);
  assert.throws(() => isNewerVersion('bad', '0.30.3'));
});
test('startup offers an update before any native download', async () => {
  const f = fixture();
  await f.updates.check();
  assert.equal(f.fetches, 1);
  assert.match(f.dialogs[0].message, /0.30.4/);
  assert.deepEqual(f.calls, []);
});
test('approval downloads once and approval after download installs', async () => {
  const f = fixture({ choices: [0, 0] });
  await f.updates.check();
  await f.updates.check({ manual: true });
  assert.equal(f.fetches, 1);
  assert.equal(f.calls[0].serverType, 'json');
  assert.equal(f.calls[1], 'download');
  assert.equal(f.installs, 0);
  f.updater.emit('update-downloaded');
  await tick();
  assert.equal(f.installs, 1);
});
test('restart can be postponed and offered again without downloading twice', async () => {
  const f = fixture({ choices: [0, 1, 0] });
  await f.updates.check();
  f.updater.emit('update-downloaded');
  await tick();
  assert.equal(f.installs, 0);
  await f.updates.check({ manual: true });
  assert.equal(f.installs, 1);
  assert.equal(f.fetches, 1);
});
test('startup is quiet when current, offline or before the first release', async () => {
  for (const options of [
    { version: '0.30.3' },
    { error: true },
    { status: 404 },
  ]) {
    const f = fixture(options);
    await f.updates.check();
    assert.equal(f.dialogs.length, 0);
    assert.equal(f.calls.length, 0);
  }
});
test('manual checks report current versions and network failures', async () => {
  const current = fixture({ version: '0.30.3' });
  await current.updates.check({ manual: true });
  assert.match(current.dialogs[0].message, /è aggiornato/);
  const offline = fixture({ error: true });
  await offline.updates.check({ manual: true });
  assert.match(offline.dialogs[0].message, /Impossibile/);
});
test('native download failure reports the error and allows retry', async () => {
  const f = fixture({ choices: [0] });
  await f.updates.check();
  f.updater.emit('error', new Error('signature rejected'));
  await tick();
  assert.match(f.dialogs[1].detail, /signature rejected/);
  await f.updates.check();
  assert.equal(f.fetches, 2);
});
test('rejects malformed or foreign download feeds', async () => {
  const f = fixture({ feed: { currentRelease: '0.30.4', releases: [] } });
  await f.updates.check({ manual: true });
  assert.match(f.dialogs[0].detail, /non è valido/);
  assert.equal(f.calls.length, 0);
});
test('development builds and shutdown never start downloads', async () => {
  const dev = fixture({ packaged: false });
  await dev.updates.check();
  await dev.updates.check({ manual: true });
  assert.equal(dev.fetches, 0);
  assert.match(dev.dialogs[0].message, /app distribuita/);
  const f = fixture();
  f.quit();
  await f.updates.check();
  f.updater.emit('update-downloaded');
  await tick();
  assert.equal(f.dialogs.length, 0);
  assert.equal(f.installs, 0);
});
test('Help About shows the app version and exposes a working check button', async () => {
  const f = fixture({ version: '0.30.3', choices: [0] });
  const menu = applicationMenu({
    app: f.app,
    showDialog: f.showDialog,
    checkForUpdates: () => f.updates.check({ manual: true }),
  });
  menu.find((entry) => entry.label === 'Help').submenu[0].click();
  await tick();
  assert.equal(f.dialogs[0].message, 'Qwen Code');
  assert.equal(f.dialogs[0].detail, 'Versione 0.30.3');
  assert.ok(f.dialogs[0].buttons.includes('Controlla aggiornamenti'));
  assert.equal(f.fetches, 1);
});
test('release feeds describe architecture-specific immutable archives with hashes', () => {
  const feed = releaseFeed({
    version: '0.30.4',
    arch: 'arm64',
    zip: Buffer.from('abc'),
    date: new Date('2026-12-17T00:00:00Z'),
  });
  assert.equal(feed.currentRelease, '0.30.4');
  const update = feed.releases[0].updateTo;
  assert.match(update.url, /electron-v0.30.4\/Qwen-Code-0.30.4-arm64.zip$/);
  assert.equal(update.size, 3);
  assert.equal(
    update.sha256,
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  );
});
