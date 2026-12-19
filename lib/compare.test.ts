import { describe, it, expect } from 'vitest';
import { arenaUrl, DEFAULT_COMPARE_IDS, resolveComparePair, spotlightUrl } from './compare';
import { PHONES } from '../data/phones';

const byId = (id: string) => PHONES.find((phone) => phone.id === id)!;

describe('resolveComparePair', () => {
  it('returns the default pair when nothing is requested', () => {
    const [a, b] = resolveComparePair();
    expect([a.id, b.id]).toEqual(DEFAULT_COMPARE_IDS);
  });

  it('honours an explicit, valid pair in order', () => {
    const [a, b] = resolveComparePair('pixel-8', 'oneplus-12');
    expect(a.id).toBe('pixel-8');
    expect(b.id).toBe('oneplus-12');
  });

  it('falls back to allowed defaults for unknown ids', () => {
    const [a, b] = resolveComparePair('does-not-exist', 'nope');
    expect([a.id, b.id]).toEqual(DEFAULT_COMPARE_IDS);
  });

  it('keeps the pair distinct when both slots request the same device', () => {
    const [a, b] = resolveComparePair('pixel-8', 'pixel-8');
    expect(a.id).toBe('pixel-8');
    expect(b.id).not.toBe('pixel-8');
  });

  it('fills the other slot with a default when only b is provided', () => {
    const [a, b] = resolveComparePair(null, 'pixel-8');
    expect(b.id).toBe('pixel-8');
    expect(a.id).not.toBe('pixel-8');
  });
});

describe('compare URLs', () => {
  it('always includes both ids for the Arena', () => {
    expect(arenaUrl(byId('pixel-8'), byId('galaxy-s24'))).toBe('/compare?a=pixel-8&b=galaxy-s24');
  });

  it('keeps the Spotlight URL clean for the default pair', () => {
    const [a, b] = resolveComparePair();
    expect(spotlightUrl(a, b)).toBe('/');
  });

  it('encodes a non-default Spotlight pair', () => {
    expect(spotlightUrl(byId('pixel-8'), byId('galaxy-s24'))).toBe('/?a=pixel-8&b=galaxy-s24');
  });
});
