import { _electron as electron, expect } from '@playwright/test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
const appPath = path.resolve(process.argv[2]);
const stateRoot = path.join(repoRoot, '.qwen/e2e-tests');
fs.mkdirSync(stateRoot, { recursive: true });
const home = fs.mkdtempSync(path.join(stateRoot, 'electron-update-smoke-'));
fs.mkdirSync(path.join(home, 'daemon/workspaces'), { recursive: true });
fs.writeFileSync(
  path.join(home, 'daemon/workspaces/test.json'),
  JSON.stringify({ primaryWorkspace: repoRoot }),
);
const env = { ...process.env, QWEN_HOME: home };
delete env.ELECTRON_RUN_AS_NODE;
const app = await electron.launch({
  executablePath: path.join(appPath, 'Contents/MacOS/Qwen Code'),
  args: [`--user-data-dir=${home}/chromium`],
  env,
  timeout: 60_000,
});
let daemonPid;
try {
  await app.evaluate(({ dialog }) => {
    dialog.showMessageBox = async (...args) => {
      globalThis.lastDialog = args.at(-1);
      return { response: 1 };
    };
  });
  const page = await app.firstWindow({ timeout: 60_000 });
  await page.waitForURL(/http:\/\/127\.0\.0\.1:\d+/, { timeout: 60_000 });
  const origin = new URL(page.url()).origin;
  daemonPid = Number(
    execFileSync(
      'lsof',
      ['-t', '-iTCP:' + new URL(origin).port, '-sTCP:LISTEN'],
      { encoding: 'utf8' },
    ).trim(),
  );
  const info = await app.evaluate(({ app, Menu, BrowserWindow }) => {
    Menu.getApplicationMenu()
      .items.find((item) => item.label === 'Help')
      .submenu.items[0].click();
    return {
      name: app.getName(),
      version: app.getVersion(),
      preferences:
        BrowserWindow.getAllWindows()[0].webContents.getLastWebPreferences(),
    };
  });
  assert.equal(info.name, 'Qwen Code');
  assert.equal(info.preferences.sandbox, true);
  assert.equal(info.preferences.nodeIntegration, false);
  const about = await app.evaluate(() => globalThis.lastDialog);
  assert.equal(about.detail, `Versione ${info.version}`);
  assert.ok(about.buttons.includes('Controlla aggiornamenti'));
  const response = await page.request.post(origin + '/language', {
    data: { language: 'it' },
  });
  assert.equal(response.status(), 200);
  await page.goto(origin + '/settings?category=General&scope=user');
  await expect(
    page.getByRole('combobox', { name: 'Lingua: interfaccia', exact: true }),
  ).toHaveText('Italiano [it]');
  await app.evaluate(({ app, autoUpdater, dialog }) => {
    dialog.showMessageBox = async () => ({ response: 0 });
    autoUpdater.quitAndInstall = () => {
      globalThis.installCalled = true;
      globalThis.installQuitPrevented = false;
      app.emit('before-quit', {
        preventDefault() {
          globalThis.installQuitPrevented = true;
        },
      });
    };
    autoUpdater.emit('update-downloaded');
  });
  await expect
    .poll(() => app.evaluate(() => globalThis.installCalled), {
      timeout: 30_000,
    })
    .toBe(true);
  assert.equal(
    await app.evaluate(() => globalThis.installQuitPrevented),
    false,
  );
  assert.throws(() => process.kill(daemonPid, 0), { code: 'ESRCH' });
  console.log(
    `Qwen Code ${info.version}: About, Italian UI, sandbox and updater shutdown handoff passed.`,
  );
} finally {
  await app.close();
}
await expect
  .poll(
    () => {
      try {
        process.kill(-daemonPid, 0);
        return true;
      } catch {
        return false;
      }
    },
    { timeout: 15_000 },
  )
  .toBe(false);
fs.rmSync(home, { recursive: true, force: true });
