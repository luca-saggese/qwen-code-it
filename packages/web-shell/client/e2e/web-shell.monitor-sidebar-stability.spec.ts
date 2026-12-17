import { expect, test } from './utils/test';
import {
  createWebShellDaemonScenario,
  installMockDaemon,
} from './utils/mockDaemon';

for (const height of [800, 450]) {
  test(`monitor at height ${height} preserves the sidebar and resource warnings do not move hovered navigation`, async ({
    page,
    baseURL,
  }) => {
    await page.setViewportSize({ width: 1280, height });
    await installMockDaemon(
      page,
      createWebShellDaemonScenario({
        capabilities: {
          workspaces: [
            {
              id: 'primary',
              cwd: '/tmp/qwen-web-shell-e2e',
              primary: true,
              trusted: true,
            },
          ],
        },
      }),
      { baseURL },
    );
    await page.route('**/daemon/status*', (route) =>
      route.fulfill({
        json: {
          v: 1,
          status: 'ok',
          generatedAt: new Date().toISOString(),
          daemon: { qwenCodeVersion: '0.0.0-e2e' },
          runtime: {
            loadAdmission: {
              enabled: true,
              overloaded: true,
              reason: 'load',
              loadRatio: 3,
              eventLoopLagP99Ms: 10,
              sampledAtMs: Date.now(),
            },
          },
        },
      }),
    );
    await page.goto('/?language=en-US', { waitUntil: 'domcontentloaded' });
    const column = page.locator('[data-web-shell-home-column]');
    const rail = page.locator('[data-web-shell-navigation-rail]');
    const home = rail.getByRole('button', { name: 'Home', exact: true });
    const monitor = rail.getByRole('button', {
      name: 'Live monitor',
      exact: true,
    });
    await expect(column).toBeVisible();
    await expect(
      column.locator('[data-web-shell-overload-strip]'),
    ).toBeVisible();
    const monitorBefore = await monitor.boundingBox();
    await monitor.click();
    await page.mouse.move(1100, height - 50);
    await expect(column).toBeVisible();
    await expect(monitor).toHaveAttribute('aria-current', 'page');
    expect(await monitor.boundingBox()).toEqual(monitorBefore);

    await rail.getByRole('button', { name: 'Collapse', exact: true }).click();
    await page.mouse.move(1100, height - 50);
    await expect(column).toBeHidden();
    await expect(rail.locator('[data-web-shell-overload-strip]')).toBeVisible();
    const homeBounds = await home.boundingBox();
    const monitorBounds = await monitor.boundingBox();
    const preview = page.locator('[data-web-shell-home-popover]');
    await home.hover();
    await expect(preview).toBeVisible();
    for (let sample = 0; sample < 8; sample++) {
      await page.waitForTimeout(100);
      expect(await home.boundingBox()).toEqual(homeBounds);
      expect(await monitor.boundingBox()).toEqual(monitorBounds);
      await expect(preview).toBeVisible();
    }
    await expect(rail.locator('[data-web-shell-overload-strip]')).toBeVisible();
    await preview.hover();
    await expect(preview).toBeVisible();
    await page.mouse.move(1100, height - 50);
    await expect(preview).toHaveCount(0);
    await rail.getByRole('button', { name: 'Expand', exact: true }).click();
    await expect(column).toBeVisible();
    await rail.getByRole('button', { name: 'Settings', exact: true }).click();
    await page.mouse.move(1100, height - 50);
    await expect(column).toBeHidden();
    await expect(page.getByTestId('inline-panel')).toHaveAttribute(
      'aria-label',
      'Settings',
    );
  });
}
