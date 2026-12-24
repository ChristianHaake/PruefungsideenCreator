import { creatorCopy, type CreatorLocale } from '../creator/creator-copy';

export const LOCALE_STORAGE_KEY = 'pic.locale.v1';

interface LocaleMeta {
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

// #39: Ergänze eine Sprache erst nach dokumentierter Betreiberfreigabe.
export const APPROVED_LOCALES: readonly CreatorLocale[] = ['de', 'en', 'fr', 'es', 'nl'];

export function availableLocales(hostname = window.location.hostname): readonly LocaleMeta[] {
  const reviewHost = ['stage.pic.haak3.de', 'localhost', '127.0.0.1', '[::1]'].includes(hostname);
  return reviewHost ? LOCALES : LOCALES.filter((meta) => APPROVED_LOCALES.includes(meta.code));
}

export function isSupportedLocale(value: string, hostname = window.location.hostname): value is CreatorLocale {
  return availableLocales(hostname).some((meta) => meta.code === value);
}

/** Start-Locale: expliziter Link-Parameter, gespeicherte Wahl, Browsersprache, sonst de. */
export function resolveInitialLocale(hostname = window.location.hostname): CreatorLocale {
  try {
    const queryLocale = new URLSearchParams(window.location.search).get('lang');
    if (queryLocale && isSupportedLocale(queryLocale, hostname)) {
      return queryLocale;
    }
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && isSupportedLocale(stored, hostname)) {
      return stored;
    }
  } catch {
    // Gesperrter Speicher darf den Start nicht verhindern.
  }
  const browser = window.navigator.language.toLowerCase().split('-')[0] ?? '';
  return isSupportedLocale(browser, hostname) ? browser : 'de';
}

/**
 * Erkennt, ob die Sprache automatisch aus der Browsersprache uebernommen
 * wurde: kein gespeicherter Wert, kein `?lang=` und eine abweichende
 * Browsersprache. Nur dann darf die App einen Wechselhinweis zeigen.
 */
export function isAutoDetectedLocale(
  hostname = window.location.hostname,
): boolean {
  try {
    const queryLocale = new URLSearchParams(window.location.search).get('lang');
    if (queryLocale && isSupportedLocale(queryLocale, hostname)) return false;
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && isSupportedLocale(stored, hostname)) return false;
  } catch {
    // Gesperrter Speicher verhindert die Erkennung, nicht den Start.
  }
  const browser = window.navigator.language.toLowerCase().split('-')[0] ?? '';
  return isSupportedLocale(browser, hostname) && browser !== 'de';
}

export function persistLocale(locale: CreatorLocale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Gesperrter Speicher bleibt ohne Fehlermeldung.
  }
}
