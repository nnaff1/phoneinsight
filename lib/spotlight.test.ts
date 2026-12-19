import { describe, it, expect } from 'vitest';
import { PHONES } from '../data/phones';
import { SPOTLIGHT_IDS, SPOTLIGHT_PHONES, wrapSpotlightIndex } from './spotlight';

describe('spotlight lineup', () => {
  it('keeps curated ids unique, valid, and backed by full phone records', () => {
    expect(new Set(SPOTLIGHT_IDS).size).toBe(SPOTLIGHT_IDS.length);
    expect(SPOTLIGHT_PHONES).toHaveLength(SPOTLIGHT_IDS.length);
    for (const phone of SPOTLIGHT_PHONES) {
      expect(PHONES).toContain(phone);
    }
  });

  it('offers more than one brand in the spotlight rotation', () => {
    const brands = new Set(SPOTLIGHT_PHONES.map((phone) => phone.brand));
    expect(brands.size).toBeGreaterThan(1);
  });

  it('wraps the index forward and backward across the lineup', () => {
    const total = SPOTLIGHT_PHONES.length;
    expect(wrapSpotlightIndex(total, total)).toBe(0);
    expect(wrapSpotlightIndex(-1, total)).toBe(total - 1);
    expect(wrapSpotlightIndex(total + 1, total)).toBe(1);
    expect(wrapSpotlightIndex(0, 0)).toBe(0);
  });
});
