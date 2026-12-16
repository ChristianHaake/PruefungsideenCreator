import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CreatorLocale } from '../creator/creator-copy';
import {
  LOCALE_STORAGE_KEY,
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
 * Stufe-1-Hook der Sprachmigration (#19).
 * Setzt document.documentElement.lang und persistiert die Wahl
 * unter pic.locale.v1.
 */
export function useLocale(): UseLocaleResult {
  const [locale, setLocaleState] = useState<CreatorLocale>(resolveInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    persistLocale(locale);
  }, [locale]);

  const setLocale = useCallback((next: CreatorLocale) => {
    setLocaleState(next);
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
