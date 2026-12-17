import { creatorCopy, type CreatorLocale } from '../creator/creator-copy';

export const LOCALE_STORAGE_KEY = 'pic.locale.v1';

export interface LocaleMeta {
  code: CreatorLocale;
  label: string;
  flag: string;
  htmlLang: string;
}

/** Ziel-Locale-Set des haak3-Standards (de, en, fr, es, nl). */
export const LOCALES: readonly LocaleMeta[] = [
  { code: 'de', label: 'Deutsch', flag: creatorCopy.de.flag, htmlLang: 'de' },
  { code: 'en', label: 'English', flag: creatorCopy.en.flag, htmlLang: 'en' },
  { code: 'fr', label: 'Français', flag: creatorCopy.fr.flag, htmlLang: 'fr' },
  { code: 'es', label: 'Español', flag: creatorCopy.es.flag, htmlLang: 'es' },
  { code: 'nl', label: 'Nederlands', flag: creatorCopy.nl.flag, htmlLang: 'nl' },
];

const SUPPORTED = new Set(LOCALES.map((l) => l.code));

export function isSupportedLocale(value: string): value is CreatorLocale {
  return SUPPORTED.has(value as CreatorLocale);
}

/** Start-Locale: expliziter Link-Parameter, gespeicherte Wahl, Browsersprache, sonst de. */
export function resolveInitialLocale(): CreatorLocale {
  try {
    const queryLocale = new URLSearchParams(window.location.search).get('lang');
    if (queryLocale && isSupportedLocale(queryLocale)) {
      return queryLocale;
    }
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && isSupportedLocale(stored)) {
      return stored;
    }
  } catch {
    // Gesperrter Speicher darf den Start nicht verhindern.
  }
  const browser = window.navigator.language.toLowerCase().split('-')[0] ?? '';
  return isSupportedLocale(browser) ? browser : 'de';
}

export function persistLocale(locale: CreatorLocale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Gesperrter Speicher bleibt ohne Fehlermeldung.
  }
}
