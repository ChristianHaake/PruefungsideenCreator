import type { ReactNode } from 'react';
import { LocaleContext, type LocaleContextValue } from './context';

export function LocaleProvider({
  value,
  children,
}: {
  value: LocaleContextValue;
  children: ReactNode;
}) {
  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}
