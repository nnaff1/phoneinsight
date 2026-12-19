import { Phone } from '../types/phone';

export const CATALOG_ITEMS_PER_PAGE = 4;

export const CATALOG_PRICE_VALUES = ['under-800', '800-1100', 'over-1100'] as const;
export const CATALOG_RAM_VALUES = ['8gb', '12gb-plus'] as const;
export const CATALOG_SORT_VALUES = ['latest', 'price-asc', 'price-desc'] as const;

export type CatalogPriceRange = 'all' | (typeof CATALOG_PRICE_VALUES)[number];
export type CatalogRamFilter = 'all' | (typeof CATALOG_RAM_VALUES)[number];
export type CatalogSort = (typeof CATALOG_SORT_VALUES)[number];

export interface CatalogFilters {
  /** `All` or an exact brand name from the collection. */
  brand: string;
  priceRange: CatalogPriceRange;
  ram: CatalogRamFilter;
  sort: CatalogSort;
  /** 1-based page number. */
  page: number;
}

export const DEFAULT_CATALOG_FILTERS: CatalogFilters = {
  brand: 'All',
  priceRange: 'all',
  ram: 'all',
  sort: 'latest',
  page: 1,
};

function isOneOf<T extends string>(values: readonly T[], value: string | null): value is T {
  return value !== null && (values as readonly string[]).includes(value);
}

/**
 * Reads catalog filters from a URL query string. Unknown or malformed values
 * fall back to defaults, so shared links can never break the page.
 */
export function parseCatalogSearch(search: string, brands: readonly string[]): CatalogFilters {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);

  const brandParam = params.get('brand');
  const brand = brandParam && brands.includes(brandParam) ? brandParam : DEFAULT_CATALOG_FILTERS.brand;

  const priceParam = params.get('price');
  const priceRange: CatalogPriceRange = isOneOf(CATALOG_PRICE_VALUES, priceParam)
    ? priceParam
    : DEFAULT_CATALOG_FILTERS.priceRange;

  const ramParam = params.get('ram');
  const ram: CatalogRamFilter = isOneOf(CATALOG_RAM_VALUES, ramParam)
    ? ramParam
    : DEFAULT_CATALOG_FILTERS.ram;

  const sortParam = params.get('sort');
  const sort: CatalogSort = isOneOf(CATALOG_SORT_VALUES, sortParam)
    ? sortParam
    : DEFAULT_CATALOG_FILTERS.sort;

  const pageParam = params.get('page');
  let page = DEFAULT_CATALOG_FILTERS.page;
  if (pageParam && /^[1-9]\d*$/.test(pageParam)) {
    const parsed = Number.parseInt(pageParam, 10);
    if (Number.isSafeInteger(parsed)) page = parsed;
  }

  return { brand, priceRange, ram, sort, page };
}

/**
 * Serialises filters into a canonical query string. Defaults are omitted, so
 * `/catalog` stays clean while non-default views are shareable and bookmarkable.
 */
export function catalogQueryString(filters: CatalogFilters): string {
  const params = new URLSearchParams();
  if (filters.brand !== DEFAULT_CATALOG_FILTERS.brand) params.set('brand', filters.brand);
  if (filters.priceRange !== DEFAULT_CATALOG_FILTERS.priceRange) params.set('price', filters.priceRange);
  if (filters.ram !== DEFAULT_CATALOG_FILTERS.ram) params.set('ram', filters.ram);
  if (filters.sort !== DEFAULT_CATALOG_FILTERS.sort) params.set('sort', filters.sort);
  if (filters.page > 1) params.set('page', String(filters.page));

  const query = params.toString();
  return query ? `?${query}` : '';
}

export function catalogHref(filters: CatalogFilters): string {
  return `/catalog${catalogQueryString(filters)}`;
}

export function filterCatalogPhones(phones: readonly Phone[], filters: CatalogFilters): Phone[] {
  return phones
    .filter((phone) => {
      if (filters.brand !== 'All' && phone.brand !== filters.brand) return false;
      if (filters.priceRange === 'under-800' && phone.price >= 800) return false;
      if (filters.priceRange === '800-1100' && (phone.price < 800 || phone.price > 1100)) return false;
      if (filters.priceRange === 'over-1100' && phone.price <= 1100) return false;
      if (filters.ram === '8gb' && phone.ramGbs !== 8) return false;
      if (filters.ram === '12gb-plus' && phone.ramGbs < 12) return false;
      return true;
    })
    .sort((a, b) => {
      if (filters.sort === 'price-asc') return a.price - b.price;
      if (filters.sort === 'price-desc') return b.price - a.price;
      return b.releaseYear - a.releaseYear;
    });
}

export function catalogTotalPages(resultCount: number, perPage = CATALOG_ITEMS_PER_PAGE): number {
  return Math.max(1, Math.ceil(resultCount / perPage));
}

export function clampCatalogPage(page: number, totalPages: number): number {
  return Math.min(Math.max(1, page), totalPages);
}
