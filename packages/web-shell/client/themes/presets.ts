/**
 * @license
 * Copyright 2026 Qwen Team
 * SPDX-License-Identifier: Apache-2.0
 */

import type { CSSProperties } from 'react';
import type { WebShellTheme } from '../themeContext';

export const presets = {
  'graphite-light': {
    mode: 'light',
    terminal: 'light',
    background: '#f8f9fb',
    foreground: '#24272e',
    accent: '#4167b4',
    syntax: 'graphite',
  },
  'classic-light': {
    mode: 'light',
    terminal: 'light',
    background: '#ffffff',
    foreground: '#0a0a0b',
    accent: '#0b66c3',
    syntax: 'github',
  },
  'qwen-dark': {
    mode: 'dark',
    terminal: 'dark',
    background: '#0d0d0d',
    foreground: '#fafafa',
    accent: '#93b6ff',
    syntax: 'github',
  },
  'ink-dark': {
    mode: 'dark',
    terminal: 'ink',
    background: '#111b2b',
    foreground: '#edf3ff',
    accent: '#81c9ee',
    syntax: 'github',
  },
} as const;

export type WebShellPresetId = keyof typeof presets;
export type WebShellThemePresets = Partial<
  Record<WebShellTheme, WebShellPresetId>
>;
export const presetIds = Object.keys(presets) as WebShellPresetId[];

export function resolvePreset(
  mode: WebShellTheme,
  id?: unknown,
): WebShellPresetId {
  return (
    presetIds.find((key) => key === id && presets[key].mode === mode) ??
    (mode === 'light' ? 'graphite-light' : 'qwen-dark')
  );
}

// Build-only CSS deltas stay out of the standalone highlighter and transcript JS.
export const presetTokens: Partial<
  Record<WebShellPresetId, Record<string, string>>
> = {
  'classic-light': {
    // The light palette before #20883. Bubbles and code follow the original
    // accent and secondary tokens, including the fill of expanded tool cards.
    '--card-foreground': 'var(--foreground)',
    '--table-section-bg': '#f3f4f6',
    '--popover-foreground': 'var(--foreground)',
    '--secondary': '#f3f3f5',
    '--secondary-foreground': '#484b52',
    '--muted': '#f3f3f5',
    '--muted-foreground': '#595b63',
    '--accent': '#f3f3f5',
    '--accent-foreground': '#151517',
    '--border': '#e3e4e6',
    '--ring': '#a3a3a5',
    '--sidebar-background': '#fafafa',
    '--sidebar-foreground': '#0a0a0b',
    '--sidebar-accent': '#f3f3f5',
    '--sidebar-accent-foreground': '#151517',
    '--sidebar-border': '#e3e4e6',
    '--sidebar-ring': '#a3a3a5',
    '--agent-gray-200': '#d4d7e2',
    '--agent-gray-500': '#595b63',
    '--subtle-bg': 'rgba(32, 31, 25, 0.05)',
    '--subtle-bg-strong': 'rgba(32, 31, 25, 0.08)',
    '--success-bg': 'rgba(31, 122, 58, 0.11)',
    '--tool-card-bg': 'var(--secondary)',
    '--chat-editor-bg-primary': 'var(--background)',
    '--chat-editor-bg-tertiary': '#f2f2f3',
    '--chat-editor-border-color': '#d8d6cc',
    '--chat-editor-shadow': 'none',
    '--chat-editor-text-primary': '#22231f',
    '--chat-editor-text-secondary': '#4c4f47',
    '--chat-editor-text-dimmed': '#5d6058',
    '--chat-editor-accent-color': 'var(--interactive-accent)',
    '--chat-editor-selection-bg': 'rgba(11, 102, 195, 0.18)',
  },
  'ink-dark': {
    '--sidebar-background': '#0d1625',
    '--agent-blue-500': '#93b6ff',
    '--sidebar-accent': '#243752',
    '--message-user-bg': '#263c5b',
    '--code-block-bg': '#0d1625',
    '--card': '#172338',
    '--popover': '#19263b',
    '--secondary': '#1e2c43',
    '--muted': '#1c293e',
    '--muted-foreground': '#aab8d1',
    '--accent': '#263751',
    '--border': '#354760',
    '--chat-editor-bg-primary': '#1e2c43',
    '--composer-idle-border': '#415675',
  },
};

export const accents = {
  blue: { light: '#1867ca', dark: '#79b7ff' },
  violet: { light: '#7247c8', dark: '#bea6ff' },
  green: { light: '#087754', dark: '#5ddbaa' },
  amber: { light: '#a05a06', dark: '#ffbf68' },
};

export const fonts = {
  serif: 'ui-serif, Georgia, "Songti SC", serif',
  mono: 'var(--font-mono, monospace)',
};

export interface ThemeEdits {
  accent?: keyof typeof accents;
  background?: string;
  foreground?: string;
  font?: keyof typeof fonts;
}
export type Appearance = WebShellThemePresets & {
  overrides?: Partial<Record<WebShellPresetId, ThemeEdits>>;
};

const macOSPresets: Partial<
  Record<
    WebShellPresetId,
    {
      background: string;
      foreground: string;
      accent: string;
      tokens: Record<string, string>;
    }
  >
> = {
  'graphite-light': {
    background: '#ffffff',
    foreground: '#1d1d1f',
    accent: '#0066cc',
    tokens: {
      '--sidebar-background': '#ececec',
      '--sidebar-accent': '#dcdcdc',
      '--card': '#ffffff',
      '--popover': '#ffffff',
      '--secondary': '#f5f5f7',
      '--muted': '#f5f5f7',
      '--accent': '#e5e5e7',
      '--border': '#d1d1d6',
      '--muted-foreground': '#6e6e73',
      '--secondary-foreground': '#6e6e73',
      '--chat-editor-bg-primary': '#ffffff',
      '--chat-editor-bg-tertiary': '#f5f5f7',
      '--chat-editor-shadow': '0 1px 3px #0000000a',
      '--scrollbar-thumb': '#bcbcc0',
      '--scrollbar-thumb-hover': '#98989d',
    },
  },
  'qwen-dark': {
    background: '#1e1e1e',
    foreground: '#f5f5f7',
    accent: '#0a84ff',
    tokens: {
      '--sidebar-background': '#282828',
      '--sidebar-accent': '#3a3a3c',
      '--card': '#2c2c2e',
      '--popover': '#323232',
      '--secondary': '#2c2c2e',
      '--muted': '#262626',
      '--accent': '#3a3a3c',
      '--border': '#48484a',
      '--muted-foreground': '#a1a1a6',
      '--secondary-foreground': '#bcbcc0',
      '--chat-editor-bg-primary': '#2c2c2e',
      '--chat-editor-bg-tertiary': '#323232',
      '--chat-editor-shadow': 'none',
      '--scrollbar-thumb': '#636366',
      '--scrollbar-thumb-hover': '#8e8e93',
    },
  },
};

function macOSPreset(id: WebShellPresetId) {
  return typeof navigator !== 'undefined' &&
    navigator.userAgent.includes('Electron/') &&
    navigator.userAgent.includes('Macintosh')
    ? macOSPresets[id]
    : undefined;
}

function luminance(hex: string) {
  const channel = (start: number) => {
    const v = parseInt(hex.slice(start, start + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

export function isColor(value: unknown): value is string {
  return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value);
}

export function readable(
  mode: WebShellTheme,
  background: string,
  foreground: string,
) {
  const bg = luminance(background);
  const fg = luminance(foreground);
  // Text also appears on fixed cards, secondary surfaces and message bubbles.
  return mode === 'light'
    ? (bg + 0.05) / (fg + 0.05) >= 6 && bg >= 0.84 && fg <= 0.1
    : (fg + 0.05) / (bg + 0.05) >= 4.5 && bg <= 0.039 && fg >= 0.4;
}

export function palette(id: WebShellPresetId, edits?: ThemeEdits) {
  const preset = { ...presets[id], ...macOSPreset(id) };
  const accent = edits?.accent
    ? accents[edits.accent][preset.mode]
    : preset.accent;
  return {
    background: edits?.background ?? preset.background,
    foreground: edits?.foreground ?? preset.foreground,
    accent,
  };
}

export function syncPortalPreset(
  root: HTMLElement,
  id: WebShellPresetId,
  careMode = false,
  edits?: ThemeEdits,
) {
  const { mode } = presets[id];
  root.dataset.webShellPreset = id;
  root.style.colorScheme = mode;
  root.classList.toggle('dark', mode === 'dark');
  root.toggleAttribute('data-web-shell-ui-font', Boolean(edits?.font));
  root.toggleAttribute(
    'data-web-shell-custom-colors',
    !careMode &&
      (Boolean(macOSPreset(id)) ||
        id !== resolvePreset(mode) ||
        Boolean(edits?.foreground || edits?.background)),
  );
}

export function editStyle(
  id: WebShellPresetId,
  edits?: ThemeEdits,
  careMode = false,
): CSSProperties {
  const { background, foreground, accent } = palette(id, edits);
  const macOS = macOSPreset(id);
  return {
    colorScheme: presets[id].mode,
    ...(!careMode &&
      macOS && {
        '--background': background,
        '--foreground': foreground,
        '--interactive-accent': accent,
        ...macOS.tokens,
        '--card-foreground': 'var(--foreground)',
        '--popover-foreground': 'var(--foreground)',
        '--accent-foreground': 'var(--foreground)',
        '--sidebar-foreground': 'var(--foreground)',
        '--sidebar-accent-foreground': 'var(--foreground)',
        '--sidebar-border': 'var(--border)',
        '--ring': 'var(--interactive-accent)',
        '--sidebar-ring': 'var(--interactive-accent)',
        '--agent-blue-500': 'var(--interactive-accent)',
        '--agent-gray-500': 'var(--muted-foreground)',
        '--table-section-bg': 'var(--secondary)',
        '--tool-card-bg': 'var(--card)',
        '--chat-editor-border-color': 'var(--border)',
        '--chat-editor-text-primary': 'var(--foreground)',
        '--chat-editor-text-secondary': 'var(--secondary-foreground)',
        '--chat-editor-text-dimmed': 'var(--muted-foreground)',
        '--chat-editor-accent-color': 'var(--interactive-accent)',
        '--chat-editor-selection-bg':
          'color-mix(in srgb, var(--interactive-accent) 25%, transparent)',
      }),
    ...(edits?.font && { '--font-ui': fonts[edits.font] }),
    ...(!careMode &&
      edits?.background && {
        '--background': background,
        ...(presets[id].mode === 'dark' && { '--agent-blue-500': '#93b6ff' }),
        '--muted-foreground':
          presets[id].mode === 'light' ? '#484e59' : '#bdc9de',
      }),
    ...(!careMode &&
      edits?.foreground && {
        '--foreground': foreground,
        '--card-foreground': foreground,
        '--popover-foreground': foreground,
        '--chat-editor-text-primary': foreground,
      }),
    ...(!careMode &&
      edits?.accent && {
        '--interactive-accent': accent,
        '--ring': accent,
        '--sidebar-ring': accent,
        '--chat-editor-accent-color': accent,
        '--sidebar-accent':
          'color-mix(in srgb, var(--interactive-accent) 16%, var(--sidebar-background))',
      }),
  };
}
