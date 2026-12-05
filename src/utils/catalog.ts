import type {
  CatalogItem,
  CatalogPillar,
  CatalogSubcategory,
  PrimaryFilter,
  SubFilter,
} from '../types';

export const SUBCATEGORIES_BY_PILLAR: Record<CatalogPillar, CatalogSubcategory[]> = {
  gastronomy: ['entradas', 'combinados', 'autorais'],
  mixology: ['autorais', 'classicos', 'sem-alcool'],
};

/**
 * Filters catalog items according to the dual-pillar primary switch
 * ("Destaques/Todos" | "Gastronomia" | "Coquetelaria") and optional subcategory.
 *
 * When `primary === 'all'`, items are interleaved (gastronomy / mixology)
 * so both pillars share equal visual prominence on mobile and desktop.
 */
export function filterCatalogItems(
  items: CatalogItem[],
  primary: PrimaryFilter,
  subFilter: SubFilter,
): CatalogItem[] {
  if (primary === 'all') {
    const gastronomy = items.filter((item) => item.pillar === 'gastronomy');
    const mixology = items.filter((item) => item.pillar === 'mixology');
    const interleaved: CatalogItem[] = [];
    const maxLen = Math.max(gastronomy.length, mixology.length);

    for (let i = 0; i < maxLen; i += 1) {
      if (gastronomy[i]) interleaved.push(gastronomy[i]);
      if (mixology[i]) interleaved.push(mixology[i]);
    }
    return interleaved;
  }

  return items.filter((item) => {
    if (item.pillar !== primary) return false;
    if (subFilter === 'all') return true;
    return item.category === subFilter;
  });
}

export function findCatalogItemById(
  items: CatalogItem[],
  id: string | undefined,
): CatalogItem | undefined {
  if (!id) return undefined;
  return items.find((item) => item.id === id);
}
