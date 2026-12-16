import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getTranslator,
  I18nProvider,
  languageDirection,
  languageLabel,
  languageSettingToWebShellLanguage,
  normalizeLanguage,
  WEB_SHELL_LANGUAGES,
} from './i18n';
import { IT } from './i18n-it';
import { getSlashCommandCompletionResult } from './completions/slashCompletion';

import { getWorkflowModeMessages } from './components/workflow-mode-messages';
import { useManagedRecoveryText } from './components/managed/managed-recovery-messages';
import { useManagedWorktreeText } from './components/managed/managed-worktree-messages';
import { useManagedDiagnosticsText } from './components/managed/managed-diagnostics-messages';

afterEach(() => vi.unstubAllGlobals());

describe('Italian UI language', () => {
  it.each(['it', 'it-IT', 'it_CH', ' IT-it ', 'Italian', 'Italiano'])(
    'resolves %s to Italian',
    (value) => {
      expect(normalizeLanguage(value)).toBe('it');
      expect(languageSettingToWebShellLanguage(value)).toBe('it');
    },
  );

  it.each(['item', 'italy', 'italiano extra'])(
    'does not accept unrelated value %s',
    (value) => {
      expect(normalizeLanguage(value)).toBe('en');
      expect(languageSettingToWebShellLanguage(value)).toBeUndefined();
    },
  );

  it('detects an Italian browser language for auto settings', () => {
    vi.stubGlobal('navigator', { language: 'it-CH' });
    expect(languageSettingToWebShellLanguage('auto')).toBe('it');
  });

  it('lists Italian in language completions and uses LTR layout', () => {
    expect(WEB_SHELL_LANGUAGES).toContain('it');
    expect(languageLabel('it')).toBe('Italiano [it]');
    expect(languageDirection('it')).toBe('ltr');
    const result = getSlashCommandCompletionResult(
      '/language ui ',
      13,
      [{ name: 'language', description: 'Change UI language' }],
      [],
      'it',
      getTranslator('it'),
    );
    expect(result?.items).toContainEqual(
      expect.objectContaining({ label: 'it', detail: 'Italiano [it]' }),
    );
  });
});

describe('Italian catalog', () => {
  it('translates navigation, composer and settings', () => {
    const t = getTranslator('it');
    expect(t('welcome.prompt')).toBe('Cosa vuoi fare?');
    expect(t('welcome.titlePrefix')).toBe('Benvenuto in');
    expect(t('settings.title')).toBe('Impostazioni');
    expect(t('settings.label.general.language')).toBe('Lingua: interfaccia');
    expect(t('welcome.placeholder')).toBe(
      'Descrivi un’attività oppure usa @ per fare riferimento a un file',
    );
    expect(t('language.changed', { language: 'Italiano [it]' })).toBe(
      'Lingua dell’interfaccia impostata su Italiano [it]',
    );
    expect(t('missing.italian.test.key')).toBe('missing.italian.test.key');
  });

  it.each([
    [0, '0 strumenti', '0 ricerche', '0 righe'],
    [1, '1 strumento', '1 ricerca', '1 riga'],
    [2, '2 strumenti', '2 ricerche', '2 righe'],
  ])('uses Italian count forms for %i', (count, tools, searches, rows) => {
    const t = getTranslator('it');
    expect(t('toolGroup.summary', { count, compact: 1 })).toBe(tools);
    expect(t('toolGroup.summary.searched', { count, compact: 1 })).toBe(
      searches,
    );
    expect(t('markdownTable.rows', { count })).toBe(rows);
  });

  it('keeps interpolated values in every catalog entry', () => {
    const en = getTranslator('en');
    const italianTranslator = getTranslator('it');
    const vars = new Proxy<Record<string, string | number>>(
      { count: 2, compact: 0 },
      {
        get: (target, key: string) => target[key] ?? `VAR_${key}_END`,
      },
    );
    for (const key of Object.keys(IT)) {
      const english = en(key, vars);
      const italian = italianTranslator(key, vars);
      expect({ key, text: italian.trim() }).not.toEqual({ key, text: '' });
      expect({ key, marker: /ZX(?:PH|TERM|NL)\d*XZ/.test(italian) }).toEqual({
        key,
        marker: false,
      });
      expect({
        key,
        vars: (italian.match(/VAR_\w+_END/g) ?? []).sort(),
      }).toEqual({ key, vars: (english.match(/VAR_\w+_END/g) ?? []).sort() });
    }
  });
});

it('localizes independent workflow and managed-session messages', () => {
  expect(getWorkflowModeMessages('it').label).toBe('Modalità workflow');
  function Probe() {
    const recovery = useManagedRecoveryText();
    const worktree = useManagedWorktreeText();
    const diagnostics = useManagedDiagnosticsText();
    return [
      recovery('managed.recovery.title'),
      worktree('baseCommit'),
      diagnostics('agents'),
    ].join(' | ');
  }
  expect(
    renderToStaticMarkup(
      createElement(I18nProvider, { language: 'it' }, createElement(Probe)),
    ),
  ).toBe('Recupero della sessione | Commit di base | Agenti figli');
});
