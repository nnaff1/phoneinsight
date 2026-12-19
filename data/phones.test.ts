import { describe, it, expect } from 'vitest';
import { PHONES } from './phones';

describe('phone catalog data', () => {
  it('has unique device ids', () => {
    const ids = PHONES.map((phone) => phone.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has complete headline specs for every device', () => {
    for (const phone of PHONES) {
      expect(phone.name.trim().length, phone.id).toBeGreaterThan(0);
      expect(phone.price, phone.id).toBeGreaterThan(0);
      expect(phone.chipset.length, phone.id).toBeGreaterThan(0);
      expect(phone.finishes.length, phone.id).toBeGreaterThan(0);
      expect(phone.technicalData.length, phone.id).toBeGreaterThan(0);
      expect(phone.ramGbs, phone.id).toBeGreaterThan(0);
      expect(phone.batteryCapacity, phone.id).toBeGreaterThan(0);
      expect(phone.weightGrams, phone.id).toBeGreaterThan(0);
    }
  });

  it('uses canonical URL-safe ids', () => {
    for (const phone of PHONES) {
      expect(phone.id, phone.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(phone.id).not.toBe('phone-model-x-pro');
    }
  });
});
