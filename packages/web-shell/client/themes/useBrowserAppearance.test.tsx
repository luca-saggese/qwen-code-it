// @vitest-environment jsdom

import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { MODE_KEY } from './browser-theme';
import { useBrowserAppearance } from './useBrowserAppearance';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it('follows system change events by default in Electron and respects manual overrides', () => {
  vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Electron/45.7.0');
  let dark = false;
  const query = new EventTarget();
  Object.defineProperty(query, 'matches', { get: () => dark });
  vi.stubGlobal('matchMedia', () => query);
  const remove = vi.spyOn(query, 'removeEventListener');
  const { result, unmount } = renderHook(useBrowserAppearance);
  expect(result.current.mode).toBe('system');
  expect(result.current.theme).toBe('light');
  act(() => {
    dark = true;
    query.dispatchEvent(new Event('change'));
  });
  expect(result.current.theme).toBe('dark');
  act(() => result.current.chooseMode('light'));
  expect(localStorage.getItem(MODE_KEY)).toBe('light');
  expect(remove).toHaveBeenCalledWith('change', expect.any(Function));
  act(() => query.dispatchEvent(new Event('change')));
  expect(result.current.theme).toBe('light');
  act(() => result.current.chooseMode(undefined));
  expect(result.current.mode).toBe('system');
  expect(result.current.theme).toBe('dark');
  expect(localStorage.getItem(MODE_KEY)).toBeNull();
  unmount();
});
