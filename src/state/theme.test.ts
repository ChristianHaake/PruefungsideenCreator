import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  THEME_STORAGE_KEY,
  applyTheme,
  isThemeMode,
  persistTheme,
  resolveInitialTheme,
  systemTheme,
} from './theme';

function mockSystemTheme(dark: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockReturnValue({ matches: dark } as MediaQueryList),
  );
}

beforeEach(() => {
  // jsdom laedt index.html nicht; das Meta-Tag der App wird hier nachgebaut.
  const meta = document.createElement('meta');
  meta.setAttribute('name', 'color-scheme');
  meta.setAttribute('content', 'light dark');
  document.head.appendChild(meta);
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.theme;
  document
    .querySelector('meta[name="color-scheme"]')
    ?.setAttribute('content', 'light dark');
});

describe('Darstellungswahl', () => {
  it('erkennt nur hell und dunkel als Modus', () => {
    expect(isThemeMode('light')).toBe(true);
    expect(isThemeMode('dark')).toBe(true);
    expect(isThemeMode('contrast')).toBe(false);
    expect(isThemeMode(null)).toBe(false);
  });

  it('folgt ohne gespeicherte Wahl der Systemvorgabe', () => {
    mockSystemTheme(true);
    expect(resolveInitialTheme()).toBe('dark');

    mockSystemTheme(false);
    expect(resolveInitialTheme()).toBe('light');
  });

  it('bevorzugt die gespeicherte Wahl vor der Systemvorgabe', () => {
    mockSystemTheme(true);
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    expect(resolveInitialTheme()).toBe('light');
  });

  it('ignoriert einen ungueltigen Speicherwert', () => {
    mockSystemTheme(true);
    window.localStorage.setItem(THEME_STORAGE_KEY, 'blau');
    expect(resolveInitialTheme()).toBe('dark');
  });

  it('setzt data-theme und das color-scheme-Meta', () => {
    applyTheme('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(
      document.querySelector('meta[name="color-scheme"]')?.getAttribute('content'),
    ).toBe('dark');
  });

  it('persistiert die Wahl und uebersteht gesperrten Speicher', () => {
    persistTheme('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    const setItem = vi
      .spyOn(window.localStorage, 'setItem')
      .mockImplementation(() => {
        throw new Error('storage blocked');
      });
    expect(() => persistTheme('light')).not.toThrow();
    setItem.mockRestore();
  });

  it('faellt ohne matchMedia auf hell zurueck', () => {
    vi.stubGlobal('matchMedia', undefined);
    expect(systemTheme()).toBe('light');
  });
});
