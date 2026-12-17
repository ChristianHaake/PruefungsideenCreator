import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CreatorLocale } from '../creator/creator-copy';
import { deCatalog, loadCatalog } from './catalog';
import {
  CatalogContext,
  type CatalogContextValue,
} from './catalogContextValue';

/**
 * Haelt den aufgeloesten Katalog der aktiven Sprache (#31).
 * Bis zum Abschluss eines Sprachwechsels bleibt der vorherige Katalog
 * sichtbar; nach fehlgeschlagenem Import greift deCatalog (status 'error').
 */
export function CatalogProvider({
  locale,
  children,
}: {
  locale: CreatorLocale;
  children: ReactNode;
}) {
  const [value, setValue] = useState<CatalogContextValue>({
    catalog: deCatalog,
    status: 'ready',
  });

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      if (locale === 'de') {
        // deCatalog steht synchron bereit; das Ergebnis wird im Mikrotask
        // gesetzt, damit der Effekt selbst kein setState ausloest.
        await Promise.resolve();
        if (cancelled) return;
        setValue((prev) =>
          prev.catalog === deCatalog && prev.status === 'ready'
            ? prev
            : { catalog: deCatalog, status: 'ready' },
        );
        return;
      }
      try {
        const next = await loadCatalog(locale);
        if (!cancelled) {
          setValue({ catalog: next, status: 'ready' });
        }
      } catch {
        if (!cancelled) {
          setValue({ catalog: deCatalog, status: 'error' });
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const stableValue = useMemo(() => value, [value]);

  return (
    <CatalogContext.Provider value={stableValue}>
      {children}
    </CatalogContext.Provider>
  );
}
