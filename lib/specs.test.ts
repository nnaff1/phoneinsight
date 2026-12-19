import { describe, it, expect } from 'vitest';
import {
  formatDisplayHeadline,
  formatPrice,
  parseBrightnessNits,
  parseMaxChargingWatts,
  parseRefreshHz,
  parseResolutionPixels,
  resolutionTier,
  winnerOf,
} from './specs';
import { Phone } from '../types/phone';

describe('winnerOf', () => {
  it('picks the higher value when higher is better', () => {
    expect(winnerOf(5000, 4000, true)).toBe('a');
    expect(winnerOf(4000, 5000, true)).toBe('b');
  });

  it('picks the lower value when lower is better', () => {
    expect(winnerOf(7.6, 8.2, false)).toBe('a');
    expect(winnerOf(8.2, 7.6, false)).toBe('b');
  });

  it('ties on equal or missing values', () => {
    expect(winnerOf(10, 10, true)).toBe('tie');
    expect(winnerOf(null, 10, true)).toBe('tie');
    expect(winnerOf(10, undefined, false)).toBe('tie');
  });
});

describe('parseBrightnessNits', () => {
  it('reads plain and comma-grouped nits values', () => {
    expect(parseBrightnessNits('2600 nits (peak)')).toBe(2600);
    expect(parseBrightnessNits('1,500 nits')).toBe(1500);
  });

  it('returns null when no nits value is present', () => {
    expect(parseBrightnessNits('HDR10+ only')).toBeNull();
  });
});

describe('parseResolutionPixels', () => {
  it('multiplies width and height', () => {
    expect(parseResolutionPixels('1440 x 3120 pixels')).toBe(1440 * 3120);
    expect(parseResolutionPixels('1080 × 2340')).toBe(1080 * 2340);
  });

  it('returns null for malformed strings', () => {
    expect(parseResolutionPixels('unknown')).toBeNull();
  });
});

describe('parseRefreshHz', () => {
  it('reads the first refresh rate', () => {
    expect(parseRefreshHz('120Hz LTPO (1-120Hz)')).toBe(120);
    expect(parseRefreshHz('90Hz')).toBe(90);
  });

  it('returns null without a Hz value', () => {
    expect(parseRefreshHz('Adaptive')).toBeNull();
  });
});

describe('parseMaxChargingWatts', () => {
  it('takes the highest wattage across wired and wireless', () => {
    expect(parseMaxChargingWatts('45W Wired / 15W Wireless')).toBe(45);
    expect(parseMaxChargingWatts('27W Wired / 18W Wireless')).toBe(27);
    expect(parseMaxChargingWatts('120W Fast Charge')).toBe(120);
  });

  it('returns null when nothing matches', () => {
    expect(parseMaxChargingWatts('Reverse wireless')).toBeNull();
  });
});

describe('resolutionTier', () => {
  it('classifies common resolution buckets', () => {
    expect(resolutionTier('1440 x 3120 pixels')).toBe('QHD+');
    expect(resolutionTier('1280 x 2800 pixels')).toBe('1.5K');
    expect(resolutionTier('1080 x 2340 pixels')).toBe('FHD+');
    expect(resolutionTier('720 x 1600 pixels')).toBe('HD+');
    expect(resolutionTier('640 x 1136 pixels')).toBe('SD');
  });

  it('returns null for unparseable input', () => {
    expect(resolutionTier('n/a')).toBeNull();
  });
});

describe('formatDisplayHeadline', () => {
  const base = { displaySize: '6.1"', displayResolution: '1080 x 2340 pixels' } as Phone;

  it('combines size and resolution tier', () => {
    expect(formatDisplayHeadline(base)).toBe('6.1" FHD+');
  });

  it('falls back to the size alone', () => {
    expect(
      formatDisplayHeadline({ displaySize: '6.1"', displayResolution: 'n/a' } as Phone)
    ).toBe('6.1"');
  });
});

describe('formatPrice', () => {
  it('formats whole USD amounts with thousands separators', () => {
    expect(formatPrice(1299)).toBe('$1,299');
    expect(formatPrice(899)).toBe('$899');
    expect(formatPrice(599)).toBe('$599');
  });
});
