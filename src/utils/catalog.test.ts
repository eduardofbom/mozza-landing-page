import { describe, expect, it } from 'vitest';
import { catalogItems } from '../data/catalog';
import {
  SUBCATEGORIES_BY_PILLAR,
  filterCatalogItems,
  findCatalogItemById,
} from './catalog';

describe('catalog data integrity and dual-pillar filtering', () => {
  it('verifies every pairedItemId resolves to an existing opposite-pillar item', () => {
    for (const item of catalogItems) {
      expect(item.pairedItemId).toBeTruthy();
      const paired = findCatalogItemById(catalogItems, item.pairedItemId);
      expect(paired).toBeDefined();
      expect(paired?.pillar).not.toBe(item.pillar);
    }
  });

  it('ensures every drink provides sensory notes and all items have PT and EN copy', () => {
    for (const item of catalogItems) {
      expect(item.name.pt.trim().length).toBeGreaterThan(0);
      expect(item.name.en.trim().length).toBeGreaterThan(0);
      expect(item.description.pt.trim().length).toBeGreaterThan(0);
      expect(item.description.en.trim().length).toBeGreaterThan(0);

      if (item.pillar === 'mixology') {
        expect(item.sensoryNotes && item.sensoryNotes.length > 0).toBe(true);
      }
    }
  });

  it('interleaves gastronomy and mixology in "all" view for dual prominence', () => {
    const all = filterCatalogItems(catalogItems, 'all', 'all');
    expect(all.length).toBe(catalogItems.length);
    expect(all[0].pillar).toBe('gastronomy');
    expect(all[1].pillar).toBe('mixology');
    expect(all[2].pillar).toBe('gastronomy');
    expect(all[3].pillar).toBe('mixology');
  });

  it('filters correctly by pillar and every configured subcategory', () => {
    for (const sub of SUBCATEGORIES_BY_PILLAR.gastronomy) {
      const results = filterCatalogItems(catalogItems, 'gastronomy', sub);
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((r) => r.pillar === 'gastronomy' && r.category === sub)).toBe(true);
    }

    for (const sub of SUBCATEGORIES_BY_PILLAR.mixology) {
      const results = filterCatalogItems(catalogItems, 'mixology', sub);
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((r) => r.pillar === 'mixology' && r.category === sub)).toBe(true);
    }
  });
});
