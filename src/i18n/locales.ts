import type { CreatorLocale } from '../creator/creator-copy';

export const LOCALE_STORAGE_KEY = 'pic.locale.v1';

export interface LocaleMeta {
  code: CreatorLocale;
  label: string;
}

/** Ziel-Locale-Set des haak3-Standards (de, en, fr, es, nl). */
export const LOCALES: readonly LocaleMeta[] = [
  { code: 'de', label: 'Deutsch' },
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'nl', label: 'Nederlands' },
];

const SUPPORTED = new Set(LOCALES.map((l) => l.code));

/** Start-Locale: gespeicherte Wahl, sonst Browsersprache, sonst de. */
export function resolveInitialLocale(): CreatorLocale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && SUPPORTED.has(stored as CreatorLocale)) {
      return stored as CreatorLocale;
    }
  } catch {
    // Gesperrter Speicher darf den Start nicht verhindern.
  }
  const browser = window.navigator.language.toLowerCase().split('-')[0] ?? '';
  return SUPPORTED.has(browser as CreatorLocale)
    ? (browser as CreatorLocale)
    : 'de';
}

export function persistLocale(locale: CreatorLocale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Gesperrter Speicher bleibt ohne Fehlermeldung.
  }
}
