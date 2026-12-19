import { PHONES } from '../data/phones';
import { Phone } from '../types/phone';

export const DEFAULT_COMPARE_IDS: [string, string] = ['galaxy-s24-ultra', 'iphone-15-pro-max'];

/** Resolves the comparison pair from URL ids, always returning two distinct devices. */
export function resolveComparePair(
  requestedAId?: string | null,
  requestedBId?: string | null
): [Phone, Phone] {
  const requestedA = PHONES.find((p) => p.id === requestedAId);
  const requestedB = PHONES.find((p) => p.id === requestedBId);
  const fallbackA = PHONES.find((p) => p.id === DEFAULT_COMPARE_IDS[0]) ?? PHONES[0];
  const fallbackB =
    PHONES.find((p) => p.id === DEFAULT_COMPARE_IDS[1] && p.id !== fallbackA.id) ??
    PHONES.find((p) => p.id !== fallbackA.id) ??
    PHONES[1];

  let phoneA = requestedA ?? fallbackA;
  let phoneB = requestedB ?? fallbackB;

  if (phoneA.id === phoneB.id) {
    const alternative = PHONES.find((p) => p.id !== phoneA.id) ?? fallbackB;
    if (requestedB && !requestedA) {
      phoneA = alternative;
    } else {
      phoneB = alternative;
    }
  }

  return [phoneA, phoneB];
}

/** Canonical Arena URL for an exact head-to-head matchup. */
export function arenaUrl(phoneA: Phone, phoneB: Phone): string {
  const params = new URLSearchParams({ a: phoneA.id, b: phoneB.id });
  return `/compare?${params.toString()}`;
}

/** Spotlight URL; stays clean when the default pair is selected. */
export function spotlightUrl(phoneA: Phone, phoneB: Phone): string {
  if (phoneA.id === DEFAULT_COMPARE_IDS[0] && phoneB.id === DEFAULT_COMPARE_IDS[1]) return '/';
  const params = new URLSearchParams({ a: phoneA.id, b: phoneB.id });
  return `/?${params.toString()}`;
}
