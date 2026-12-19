import { describe, it, expect } from 'vitest';
import { PHONES } from '../data/phones';
import { slugifyPhoneId, validatePhone } from './phone-validation';

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));

describe('slugifyPhoneId', () => {
  it('normalises names into canonical slugs', () => {
    expect(slugifyPhoneId('Pixel 9 Pro XL')).toBe('pixel-9-pro-xl');
    expect(slugifyPhoneId('  Xiaomi 15 Ultra — Leica  ')).toBe('xiaomi-15-ultra-leica');
    expect(slugifyPhoneId('Café Phone')).toBe('cafe-phone');
  });
});

describe('validatePhone', () => {
  it('accepts and normalises every phone in the current catalog', () => {
    for (const phone of PHONES) {
      const result = validatePhone(phone);
      expect(result.ok, phone.id).toBe(true);
      if (result.ok) {
        expect(result.phone.id).toBe(phone.id);
        expect(result.phone.finishes.length).toBe(phone.finishes.length);
        expect(result.phone.technicalData.length).toBe(phone.technicalData.length);
      }
    }
  });

  it('trims text fields and lowercases finish colours', () => {
    const phone = clone(PHONES[0]);
    phone.id = '  TEST-PHONE  '.toLowerCase();
    phone.name = '  Test Phone  ';
    phone.finishes = [{ name: ' Graphite ', hex: '#ABCDEF' }];

    const result = validatePhone(phone);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.phone.id).toBe('test-phone');
      expect(result.phone.name).toBe('Test Phone');
      expect(result.phone.finishes[0]).toEqual({ name: 'Graphite', hex: '#abcdef' });
    }
  });

  it('rejects invalid ids, enum values, and numbers', () => {
    const phone = clone(PHONES[0]) as unknown as Record<string, unknown>;
    phone.id = 'Bad ID!';
    phone.brand = 'Nokia';
    phone.price = -5;
    phone.releaseYear = 2024.5;

    const result = validatePhone(phone);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.id).toBeTruthy();
      expect(result.errors.brand).toBeTruthy();
      expect(result.errors.price).toBeTruthy();
      expect(result.errors.releaseYear).toBeTruthy();
    }
  });

  it('requires complete finishes and technical data', () => {
    const phone = clone(PHONES[0]) as unknown as Record<string, unknown>;
    phone.finishes = [{ name: 'Black', hex: 'black' }];
    phone.technicalData = [{ title: 'Display', items: [{ label: 'TYPE', value: '' }] }];

    const result = validatePhone(phone);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.finishes).toBeTruthy();
      expect(result.errors.technicalData).toBeTruthy();
    }
  });

  it('drops blank optional fields', () => {
    const phone = clone(PHONES[0]) as unknown as Record<string, unknown>;
    phone.statusTag = '';
    phone.condition = '';

    const result = validatePhone(phone);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.phone.statusTag).toBeUndefined();
      expect(result.phone.condition).toBeUndefined();
    }
  });

  it('rejects non-object payloads', () => {
    expect(validatePhone(null).ok).toBe(false);
    expect(validatePhone([]).ok).toBe(false);
    expect(validatePhone('phone').ok).toBe(false);
  });
});
