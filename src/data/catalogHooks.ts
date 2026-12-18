import { useContext } from 'react';
import { CatalogContext } from './catalogContextValue';
import type { Catalog } from './catalog';

export function useCatalogContext() {
  return useContext(CatalogContext);
}

export function useCatalog(): Catalog {
  return useContext(CatalogContext).catalog;
}

