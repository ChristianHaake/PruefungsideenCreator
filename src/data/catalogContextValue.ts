import { createContext } from 'react';
import type { Catalog } from './catalog';
import { deCatalog } from './catalog';

export type CatalogStatus = 'ready' | 'error';

export interface CatalogContextValue {
  catalog: Catalog;
  status: CatalogStatus;
}

export const CatalogContext = createContext<CatalogContextValue>({
  catalog: deCatalog,
  status: 'ready',
});
