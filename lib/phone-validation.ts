import { Phone, SpecCategory } from '../types/phone';

export const PHONE_BRANDS = ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Sony'] as const;
export const PHONE_STATUS_TAGS = ['ARCHIVE', 'VINTAGE', 'PRISTINE', 'FLAGSHIP', 'EDITORIAL PICK'] as const;
export const PHONE_CONDITIONS = ['Pristine (New)', 'Archive - Flawless', 'Vintage - Excellent'] as const;

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;

export type PhoneValidationResult =
  | { ok: true; phone: Phone }
  | { ok: false; errors: Record<string, string> };

/** Turns a device name into a canonical URL slug, e.g. "Pixel 9 Pro XL" -> "pixel-9-pro-xl". */
export function slugifyPhoneId(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

type Obj = Record<string, unknown>;
type Errors = Record<string, string>;

function asRecord(value: unknown): Obj | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Obj)
    : null;
}

function readString(source: Obj, key: string, label: string, errors: Errors): string {
  const raw = source[key];
  if (typeof raw !== 'string' || raw.trim() === '') {
    errors[key] = `${label} is required.`;
    return '';
  }
  return raw.trim();
}

function readOptionalString(source: Obj, key: string): string | undefined {
  const raw = source[key];
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  return trimmed === '' ? undefined : trimmed;
}

function readNumber(
  source: Obj,
  key: string,
  label: string,
  options: { min: number; max: number; integer?: boolean },
  errors: Errors
): number {
  const raw = source[key];
  const value =
    typeof raw === 'number' ? raw : typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : NaN;

  if (!Number.isFinite(value)) {
    errors[key] = `${label} must be a number.`;
    return options.min;
  }
  if (options.integer && !Number.isInteger(value)) {
    errors[key] = `${label} must be a whole number.`;
    return value;
  }
  if (value < options.min || value > options.max) {
    errors[key] = `${label} must be between ${options.min} and ${options.max}.`;
  }
  return value;
}

function readEnum<T extends string>(
  source: Obj,
  key: string,
  allowed: readonly T[],
  label: string,
  errors: Errors,
  optional: boolean
): T | undefined {
  const raw = source[key];
  if (optional && (raw === undefined || raw === null || raw === '')) return undefined;
  if (typeof raw !== 'string' || !allowed.includes(raw as T)) {
    errors[key] = `${label} is not valid.`;
    return undefined;
  }
  return raw as T;
}

function readFinishes(source: Obj, errors: Errors): Phone['finishes'] {
  const raw = source.finishes;
  if (!Array.isArray(raw) || raw.length === 0) {
    errors.finishes = 'At least one finish is required.';
    return [];
  }
  if (raw.length > 20) {
    errors.finishes = 'Maximum 20 finishes.';
    return [];
  }

  const finishes: Phone['finishes'] = [];
  raw.forEach((entry, index) => {
    const record = asRecord(entry);
    const name = record ? readOptionalString(record, 'name') : undefined;
    const hex = record ? readOptionalString(record, 'hex') : undefined;
    if (!name) {
      errors.finishes = `Finish #${index + 1}: name is required.`;
      return;
    }
    if (!hex || !HEX_PATTERN.test(hex)) {
      errors.finishes = `Finish #${index + 1}: colour must be a 6-digit hex value (#rrggbb).`;
      return;
    }
    finishes.push({ name, hex: hex.toLowerCase() });
  });

  if (Object.keys(errors).every((key) => key !== 'finishes') && finishes.length !== raw.length) {
    errors.finishes = 'Some finishes are incomplete.';
  }
  return finishes;
}

function readTechnicalData(source: Obj, errors: Errors): SpecCategory[] {
  const raw = source.technicalData;
  if (!Array.isArray(raw) || raw.length === 0) {
    errors.technicalData = 'At least one technical data category is required.';
    return [];
  }
  if (raw.length > 30) {
    errors.technicalData = 'Maximum 30 technical data categories.';
    return [];
  }

  const categories: SpecCategory[] = [];
  raw.forEach((categoryEntry, categoryIndex) => {
    const category = asRecord(categoryEntry);
    const title = category ? readOptionalString(category, 'title') : undefined;
    if (!title) {
      errors.technicalData = `Category #${categoryIndex + 1}: title is required.`;
      return;
    }

    const rawItems = category?.items;
    if (!Array.isArray(rawItems) || rawItems.length === 0) {
      errors.technicalData = `Category "${title}": at least one item is required.`;
      return;
    }
    if (rawItems.length > 60) {
      errors.technicalData = `Category "${title}": maximum 60 items.`;
      return;
    }

    const items: SpecCategory['items'] = [];
    rawItems.forEach((itemEntry, itemIndex) => {
      const item = asRecord(itemEntry);
      const label = item ? readOptionalString(item, 'label') : undefined;
      const value = item ? readOptionalString(item, 'value') : undefined;
      if (!label) {
        errors.technicalData = `Category "${title}", item #${itemIndex + 1}: label is required.`;
        return;
      }
      if (!value) {
        errors.technicalData = `Category "${title}", item #${itemIndex + 1}: value is required.`;
        return;
      }
      const subtext = item ? readOptionalString(item, 'subtext') : undefined;
      items.push({
        label,
        value,
        ...(subtext ? { subtext } : {}),
        ...(item?.highlight === true ? { highlight: true } : {}),
      });
    });

    if (items.length === rawItems.length) {
      categories.push({ title, items });
    }
  });

  if (Object.keys(errors).every((key) => key !== 'technicalData') && categories.length !== raw.length) {
    errors.technicalData = 'Some technical data categories are incomplete.';
  }
  return categories;
}

/**
 * Validates an unknown JSON payload before it is written to the catalog.
 * Returns a fully normalised Phone so the stored JSON stays clean and typed.
 */
export function validatePhone(input: unknown): PhoneValidationResult {
  const source = asRecord(input);
  if (!source) {
    return { ok: false, errors: { form: 'Payload is not valid.' } };
  }

  const errors: Errors = {};

  const id = readString(source, 'id', 'ID', errors);
  if (id && !ID_PATTERN.test(id)) {
    errors.id = 'ID may only contain lowercase letters, numbers, and hyphens (e.g. pixel-9-pro).';
  }
  if (id.length > 80) {
    errors.id = 'ID must be at most 80 characters.';
  }

  const name = readString(source, 'name', 'Device name', errors);
  const brand = readEnum(source, 'brand', PHONE_BRANDS, 'Brand', errors, false) ?? 'Samsung';
  const tagline = readString(source, 'tagline', 'Tagline', errors);
  const releaseDate = readString(source, 'releaseDate', 'Release date', errors);
  const releaseYear = readNumber(source, 'releaseYear', 'Release year', { min: 1990, max: 2100, integer: true }, errors);
  const price = readNumber(source, 'price', 'Price (USD)', { min: 1, max: 100000 }, errors);
  const statusTag = readEnum(source, 'statusTag', PHONE_STATUS_TAGS, 'Status tag', errors, true);
  const condition = readEnum(source, 'condition', PHONE_CONDITIONS, 'Condition', errors, true);

  const chipset = readString(source, 'chipset', 'Chipset', errors);
  const chipsetArch = readString(source, 'chipsetArch', 'Process node', errors);
  const chipsetDescription = readString(source, 'chipsetDescription', 'Chipset description', errors);
  const displaySummary = readString(source, 'displaySummary', 'Display summary', errors);
  const displayType = readString(source, 'displayType', 'Display type', errors);
  const displaySize = readString(source, 'displaySize', 'Display size', errors);
  const displayResolution = readString(source, 'displayResolution', 'Display resolution', errors);
  const displayRefresh = readString(source, 'displayRefresh', 'Refresh rate', errors);
  const displayBrightness = readString(source, 'displayBrightness', 'Peak brightness', errors);
  const cameraSummary = readString(source, 'cameraSummary', 'Camera summary', errors);
  const cameraMainSensor = readString(source, 'cameraMainSensor', 'Main sensor', errors);
  const cameraMegapixels = readNumber(source, 'cameraMegapixels', 'Camera megapixels', { min: 1, max: 2000 }, errors);
  const cameraOpticalZoom = readString(source, 'cameraOpticalZoom', 'Optical zoom', errors);
  const batteryCapacity = readNumber(source, 'batteryCapacity', 'Battery capacity', { min: 1, max: 30000, integer: true }, errors);
  const batterySummary = readString(source, 'batterySummary', 'Battery summary', errors);
  const chargingSpeed = readString(source, 'chargingSpeed', 'Charging speed', errors);
  const chargingSpeedShort = readString(source, 'chargingSpeedShort', 'Charging short label', errors);
  const dimensions = readString(source, 'dimensions', 'Dimensions', errors);
  const dimensionDepthMm = readNumber(source, 'dimensionDepthMm', 'Depth (mm)', { min: 0.1, max: 30 }, errors);
  const weightGrams = readNumber(source, 'weightGrams', 'Weight (g)', { min: 1, max: 1000 }, errors);
  const materials = readString(source, 'materials', 'Materials', errors);
  const baseRam = readString(source, 'baseRam', 'Base RAM', errors);
  const ramGbs = readNumber(source, 'ramGbs', 'RAM (GB)', { min: 1, max: 128 }, errors);
  const baseStorage = readString(source, 'baseStorage', 'Base storage', errors);
  const software = readString(source, 'software', 'Software', errors);
  const osUpdates = readString(source, 'osUpdates', 'Software support', errors);
  const specialFeature = readString(source, 'specialFeature', 'Special feature', errors);

  const finishes = readFinishes(source, errors);
  const technicalData = readTechnicalData(source, errors);

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    phone: {
      id,
      name,
      brand,
      tagline,
      releaseDate,
      releaseYear,
      price,
      ...(statusTag ? { statusTag } : {}),
      ...(condition ? { condition } : {}),
      chipset,
      chipsetArch,
      chipsetDescription,
      displaySummary,
      displayType,
      displaySize,
      displayResolution,
      displayRefresh,
      displayBrightness,
      cameraSummary,
      cameraMainSensor,
      cameraMegapixels,
      cameraOpticalZoom,
      batteryCapacity,
      batterySummary,
      chargingSpeed,
      chargingSpeedShort,
      dimensions,
      dimensionDepthMm,
      weightGrams,
      materials,
      baseRam,
      ramGbs,
      baseStorage,
      software,
      osUpdates,
      specialFeature,
      finishes,
      technicalData,
    },
  };
}
