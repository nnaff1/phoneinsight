import { PHONES } from '../data/phones';
import { Phone } from '../types/phone';

/**
 * Curated cover stories for the Spotlight hero, ordered as an editorial
 * sequence: the complete flagship, the camera specialist, the ecosystem
 * pick, and the charging/value outlier. Every id must exist in PHONES.
 */
export const SPOTLIGHT_IDS = [
  'galaxy-s24-ultra',
  'xiaomi-14-ultra',
  'iphone-15-pro-max',
  'oneplus-12',
] as const;

export const SPOTLIGHT_PHONES: Phone[] = SPOTLIGHT_IDS.map((id) =>
  PHONES.find((phone) => phone.id === id)
).filter((phone): phone is Phone => Boolean(phone));

/** Wraps a spotlight index in either direction so the carousel loops cleanly. */
export function wrapSpotlightIndex(index: number, total = SPOTLIGHT_PHONES.length): number {
  if (total <= 0) return 0;
  return ((Math.trunc(index) % total) + total) % total;
}
