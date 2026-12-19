import { Phone } from '../types/phone';

export type Winner = 'a' | 'b' | 'tie';

/** Returns which side wins a numeric comparison; equal/missing values tie. */
export function winnerOf(
  a: number | null | undefined,
  b: number | null | undefined,
  higherIsBetter: boolean
): Winner {
  if (a == null || b == null || a === b) return 'tie';
  return (higherIsBetter ? a > b : a < b) ? 'a' : 'b';
}

/** Extracts peak brightness in nits, e.g. "2600 nits (peak)" -> 2600. */
export function parseBrightnessNits(value: string): number | null {
  const match = value.match(/(\d[\d,]*)\s*nits/i);
  return match ? Number(match[1].replace(/,/g, '')) : null;
}

/** Extracts the total pixel count from "1440 x 3120 pixels". */
export function parseResolutionPixels(value: string): number | null {
  const match = value.match(/(\d{3,4})\s*[x×]\s*(\d{3,4})/i);
  if (!match) return null;
  return Number(match[1]) * Number(match[2]);
}

/** Extracts the highest refresh rate in Hz, e.g. "120Hz LTPO (1-120Hz)" -> 120. */
export function parseRefreshHz(value: string): number | null {
  const match = value.match(/(\d+(?:\.\d+)?)\s*Hz/i);
  return match ? Number(match[1]) : null;
}

/** Extracts the highest charging wattage, e.g. "45W Wired / 15W Wireless" -> 45. */
export function parseMaxChargingWatts(value: string): number | null {
  const watts = [...value.matchAll(/(\d+(?:\.\d+)?)\s*W\b/g)].map((match) => Number(match[1]));
  return watts.length > 0 ? Math.max(...watts) : null;
}

/** Formats a USD price for the UI, e.g. 1299 -> "$1,299". */
export function formatPrice(usd: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(usd);
}

/** Derives a human-readable resolution class from the raw resolution string. */
export function resolutionTier(resolution: string): string | null {
  const match = resolution.match(/(\d{3,4})\s*[x×]\s*(\d{3,4})/i);
  if (!match) return null;

  const shortSide = Math.min(Number(match[1]), Number(match[2]));
  if (shortSide >= 1440) return 'QHD+';
  if (shortSide >= 1280) return '1.5K';
  if (shortSide >= 1000) return 'FHD+';
  if (shortSide >= 720) return 'HD+';
  return 'SD';
}

/** Formats the hero display headline without hardcoding a resolution tier. */
export function formatDisplayHeadline(phone: Phone): string {
  const tier = resolutionTier(phone.displayResolution);
  return tier ? `${phone.displaySize} ${tier}` : phone.displaySize;
}
