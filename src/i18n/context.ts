import { createContext, useContext } from 'react';
import type { CreatorLocale } from '../creator/creator-copy';
import { ui, type UiKey } from './ui';

export interface LocaleContextValue {
  locale: CreatorLocale;
  setLocale: (locale: CreatorLocale) => void;
  t: (key: UiKey, vars?: Record<string, string | number>) => string;
}

const fallbackValue: LocaleContextValue = {
  locale: 'de',
  setLocale: () => undefined,
  t: (key, vars) => ui('de', key, vars),
};

export const LocaleContext = createContext<LocaleContextValue>(fallbackValue);

export function useLocaleContext(): LocaleContextValue {
  return useContext(LocaleContext);
}

export function useT() {
  return useContext(LocaleContext).t;
}
