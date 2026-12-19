/**
 * Darstellungswahl der App (Hell/Dunkel).
 *
 * Ohne gespeicherte Wahl folgt die App der Systemvorgabe des Browsers
 * (`prefers-color-scheme`). Eine manuelle Wahl setzt `data-theme` auf
 * `<html>` und bleibt unter `pic.theme.v1` lokal gespeichert.
 * Gesperrter Speicher darf die Wahl nicht verhindern.
 */
export const THEME_STORAGE_KEY = 'pic.theme.v1';

export type ThemeMode = 'light' | 'dark';

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

/** Systemvorgabe des Browsers; ohne `matchMedia` gilt Hell. */
export function systemTheme(): ThemeMode {
  try {
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

/**
 * Wirksamer Modus beim Start: gespeicherte Wahl, sonst der vom Vorab-Skript
 * in `index.html` gesetzte Wert, sonst die Systemvorgabe.
 */
export function resolveInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeMode(stored)) return stored;
  } catch {
    // Gesperrter Speicher darf den Start nicht verhindern.
  }
  const applied = document.documentElement.dataset.theme;
  if (isThemeMode(applied)) return applied;
  return systemTheme();
}

/** Setzt die Wahl am Dokument; der CSS-Block `:root[data-theme]` greift darauf. */
export function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement;
  root.dataset.theme = mode;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute('content', mode);
}

export function persistTheme(mode: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Gesperrter Speicher bleibt ohne Fehlermeldung.
  }
}
