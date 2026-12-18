import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CreatorLocale } from '../creator/creator-copy';
import {
  LOCALE_STORAGE_KEY,
  isSupportedLocale,
  persistLocale,
  resolveInitialLocale,
} from './locales';
import { ui, type UiKey } from './ui';

export interface UseLocaleResult {
  locale: CreatorLocale;
  setLocale: (locale: CreatorLocale) => void;
  t: (key: UiKey, vars?: Record<string, string | number>) => string;
}

/**
 * Sprachzustand der App (#19, Stufe 2).
 * Setzt document.documentElement.lang und persistiert die Wahl unter pic.locale.v1.
 * Ein einmaliger Link-Parameter ?lang=<code> wird nach der Anwendung entfernt.
 */
export function useLocale(): UseLocaleResult {
  const [locale, setLocaleState] = useState<CreatorLocale>(resolveInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    persistLocale(locale);
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      window.history.replaceState(
        window.history.state,
        '',
        `${url.pathname}${url.search}${url.hash}`,
      );
    }
  }, [locale]);

  const setLocale = useCallback((next: CreatorLocale) => {
    if (isSupportedLocale(next)) setLocaleState(next);
  }, []);

  const t = useCallback(
    (key: UiKey, vars?: Record<string, string | number>) =>
      ui(locale, key, vars),
    [locale],
  );

  return useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );
}

export { LOCALE_STORAGE_KEY };
