import { expect, test } from './utils/test';
import {
  createWebShellDaemonScenario,
  DEFAULT_DAEMON_CAPABILITIES_FEATURES,
  installMockDaemon,
} from './utils/mockDaemon';

test('selects Italian in settings and keeps it after reload', async ({
  page,
  baseURL,
}) => {
  const scenario = createWebShellDaemonScenario({
    capabilities: {
      features: [...DEFAULT_DAEMON_CAPABILITIES_FEATURES, 'user_language_sync'],
    },
    settings: {
      v: 1,
      settings: [
        {
          key: 'general.language',
          type: 'enum',
          label: 'Language: UI',
          category: 'General',
          requiresRestart: true,
          default: 'auto',
          values: { effective: 'en' },
        },
      ],
    },
  });
  await installMockDaemon(page, scenario, { baseURL });
  const languages: string[] = [];
  await page.route('**/language', async (route) => {
    if (route.request().method() !== 'POST') {
      await route.fallback();
      return;
    }
    const { language } = route.request().postDataJSON();
    languages.push(language);
    scenario.settings.settings[0].values = {
      effective: language,
      user: language,
    };
    await route.fulfill({
      json: {
        language,
        outputLanguage: null,
        refresh: { runtimes: 0, sessions: 0, failed: 0 },
      },
    });
  });

  await page.goto('/settings?category=General&scope=user');
  await page
    .getByRole('combobox', { name: 'Language: UI', exact: true })
    .click();
  await page
    .getByRole('option', { name: 'Italiano [it]', exact: true })
    .click();
  await expect.poll(() => languages).toEqual(['it']);
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(
    page.getByRole('navigation', { name: 'Impostazioni' }),
  ).toBeVisible();
  await expect(
    page.getByRole('combobox', { name: 'Lingua: interfaccia', exact: true }),
  ).toHaveText('Italiano [it]');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(
    page.getByRole('combobox', { name: 'Lingua: interfaccia', exact: true }),
  ).toHaveText('Italiano [it]');
});
