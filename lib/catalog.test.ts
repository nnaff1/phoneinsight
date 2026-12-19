import { describe, it, expect } from 'vitest';
import {
  CATALOG_ITEMS_PER_PAGE,
  DEFAULT_CATALOG_FILTERS,
  catalogHref,
  catalogQueryString,
  catalogTotalPages,
  clampCatalogPage,
  filterCatalogPhones,
  parseCatalogSearch,
  CatalogFilters,
} from './catalog';
import { PHONES } from '../data/phones';
import { Phone } from '../types/phone';

const BRANDS = Array.from(new Set(PHONES.map((phone) => phone.brand))).sort();
const filters = (patch: Partial<CatalogFilters> = {}): CatalogFilters => ({
  ...DEFAULT_CATALOG_FILTERS,
  ...patch,
});

describe('parseCatalogSearch', () => {
  it('returns defaults for an empty or unrelated query string', () => {
    expect(parseCatalogSearch('', BRANDS)).toEqual(DEFAULT_CATALOG_FILTERS);
    expect(parseCatalogSearch('?utm_source=newsletter', BRANDS)).toEqual(DEFAULT_CATALOG_FILTERS);
  });

  it('reads every supported filter', () => {
    expect(
      parseCatalogSearch('?brand=Samsung&price=800-1100&ram=12gb-plus&sort=price-asc&page=2', BRANDS)
    ).toEqual({
      brand: 'Samsung',
      priceRange: '800-1100',
      ram: '12gb-plus',
      sort: 'price-asc',
      page: 2,
    });
  });

  it('falls back when a value is unknown or malformed', () => {
    expect(
      parseCatalogSearch(
        '?brand=Nokia&price=free&ram=64gb&sort=random&page=-1',
        BRANDS
      )
    ).toEqual(DEFAULT_CATALOG_FILTERS);

    for (const page of ['0', '1.5', 'two', '999999999999999999999999']) {
      expect(parseCatalogSearch(`?page=${page}`, BRANDS).page).toBe(1);
    }
  });

  it('accepts the query string with or without a leading question mark', () => {
    expect(parseCatalogSearch('brand=Sony', BRANDS).brand).toBe('Sony');
    expect(parseCatalogSearch('?brand=Sony', BRANDS).brand).toBe('Sony');
  });
});

describe('catalog URLs', () => {
  it('keeps the default view clean', () => {
    expect(catalogQueryString(DEFAULT_CATALOG_FILTERS)).toBe('');
    expect(catalogHref(DEFAULT_CATALOG_FILTERS)).toBe('/catalog');
  });

  it('serialises non-default filters in a stable order and omits defaults', () => {
    expect(
      catalogHref({
        brand: 'Samsung',
        priceRange: 'over-1100',
        ram: 'all',
        sort: 'price-desc',
        page: 3,
      })
    ).toBe('/catalog?brand=Samsung&price=over-1100&sort=price-desc&page=3');
  });

  it('round-trips through parseCatalogSearch', () => {
    const original = filters({ brand: 'Google', priceRange: 'under-800', ram: '8gb', sort: 'price-asc', page: 2 });
    expect(parseCatalogSearch(catalogQueryString(original), BRANDS)).toEqual(original);
  });
});

describe('filterCatalogPhones', () => {
  it('filters price bands at exact boundaries', () => {
    const make = (id: string, price: number) => ({ ...PHONES[0], id, price });

    const list = [make('a', 799), make('b', 800), make('c', 1100), make('d', 1101)];

    expect(filterCatalogPhones(list, filters({ priceRange: 'under-800' })).map((p) => p.id)).toEqual(['a']);
    expect(filterCatalogPhones(list, filters({ priceRange: '800-1100' })).map((p) => p.id)).toEqual(['b', 'c']);
    expect(filterCatalogPhones(list, filters({ priceRange: 'over-1100' })).map((p) => p.id)).toEqual(['d']);
  });

  it('filters RAM tiers and brand together', () => {
    const make = (id: string, brand: Phone['brand'], ramGbs: number) => ({ ...PHONES[0], id, brand, ramGbs });
    const list = [make('s8', 'Samsung', 8), make('s12', 'Samsung', 12), make('g12', 'Google', 12), make('a8', 'Apple', 8)];

    expect(
      filterCatalogPhones(list, filters({ brand: 'Samsung', ram: '12gb-plus' })).map((p) => p.id)
    ).toEqual(['s12']);
    expect(
      filterCatalogPhones(list, filters({ ram: '8gb' })).map((p) => p.id).sort()
    ).toEqual(['a8', 's8']);
  });

  it('sorts by latest release or price without mutating the source list', () => {
    const source = [...PHONES];

    const latestYears = filterCatalogPhones(source, filters()).map((p) => p.releaseYear);
    expect(latestYears).toEqual([...latestYears].sort((a, b) => b - a));

    const ascPrices = filterCatalogPhones(source, filters({ sort: 'price-asc' })).map((p) => p.price);
    expect(ascPrices).toEqual([...ascPrices].sort((a, b) => a - b));

    const descPrices = filterCatalogPhones(source, filters({ sort: 'price-desc' })).map((p) => p.price);
    expect(descPrices).toEqual([...descPrices].sort((a, b) => b - a));

    expect(source).toEqual(PHONES);
  });
});

describe('catalog pagination', () => {
  it('computes at least one page and clamps out-of-range pages', () => {
    expect(catalogTotalPages(0)).toBe(1);
    expect(catalogTotalPages(CATALOG_ITEMS_PER_PAGE)).toBe(1);
    expect(catalogTotalPages(CATALOG_ITEMS_PER_PAGE + 1)).toBe(2);
    expect(clampCatalogPage(9, 3)).toBe(3);
    expect(clampCatalogPage(0, 3)).toBe(1);
    expect(clampCatalogPage(2, 3)).toBe(2);
  });
});
