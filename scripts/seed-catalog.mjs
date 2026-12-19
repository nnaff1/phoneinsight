import { writeFileSync } from 'node:fs';
import { CHIPSETS } from './catalog/chipsets.mjs';
import { SAMSUNG } from './catalog/samsung.mjs';
import { APPLE } from './catalog/apple.mjs';
import { GOOGLE } from './catalog/google.mjs';
import { ONEPLUS } from './catalog/oneplus.mjs';
import { XIAOMI } from './catalog/xiaomi.mjs';
import { SONY } from './catalog/sony.mjs';

const RAW = [...SAMSUNG, ...APPLE, ...GOOGLE, ...ONEPLUS, ...XIAOMI, ...SONY];

function toPhone(raw) {
  const chip = CHIPSETS[raw.chip];
  if (!chip) throw new Error(`Unknown chipset key "${raw.chip}" for ${raw.id}`);
  const [chipName, arch, cpu, gpu, chipDescription] = chip;
  const [type, size, resolution, refresh, brightness, displaySummary, protection] = raw.disp;
  const [cameraSummary, cameraMainSensor, cameraMegapixels, zoom, rearArray, video, selfie] = raw.cam;
  const [batteryCapacity, chargingSpeed, chargingShort, batterySummary] = raw.bat;
  const [dimensions, depth, weight, materials, sim, ip] = raw.body;
  const [baseRam, ramGbs, baseStorage, storageVariants] = raw.mem;
  const [software, osUpdates] = raw.sw;
  const net = raw.net ?? 'GSM / HSPA / LTE / 5G';

  const bodyItems = [
    { label: 'DIMENSIONS', value: dimensions },
    { label: 'WEIGHT', value: `${weight} g` },
    { label: 'BUILD MATERIALS', value: materials },
    { label: 'SIM', value: sim },
    { label: 'RESISTANCE', value: ip },
  ];
  const memoryItems = [
    { label: 'INTERNAL', value: `${baseRam} RAM, ${baseStorage}` },
    ...(storageVariants ? [{ label: 'OPTIONS', value: storageVariants }] : []),
  ];

  return {
    id: raw.id,
    name: raw.name,
    brand: raw.brand,
    tagline: raw.tagline,
    releaseDate: raw.date,
    releaseYear: raw.year,
    price: raw.price,
    statusTag: raw.tag ?? 'FLAGSHIP',
    condition: 'Pristine (New)',
    chipset: chipName,
    chipsetArch: arch,
    chipsetDescription: chipDescription,
    displaySummary,
    displayType: type,
    displaySize: size,
    displayResolution: resolution,
    displayRefresh: refresh,
    displayBrightness: brightness,
    cameraSummary,
    cameraMainSensor,
    cameraMegapixels,
    cameraOpticalZoom: zoom,
    batteryCapacity,
    batterySummary: batterySummary ?? `${batteryCapacity} mAh Battery`,
    chargingSpeed,
    chargingSpeedShort: chargingShort,
    dimensions,
    dimensionDepthMm: depth,
    weightGrams: weight,
    materials,
    baseRam,
    ramGbs,
    baseStorage,
    software,
    osUpdates,
    specialFeature: raw.feature,
    finishes: raw.finishes.map(([name, hex]) => ({ name, hex })),
    technicalData: [
      { title: 'Network', items: [{ label: 'TECHNOLOGY', value: net }, { label: 'CONNECTIVITY', value: raw.conn }] },
      { title: 'Body', items: bodyItems },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: `${type}, ${refresh}, ${brightness}` },
          { label: 'SIZE', value: size },
          { label: 'RESOLUTION', value: resolution },
          { label: 'PROTECTION', value: protection },
        ],
      },
      {
        title: 'Platform',
        items: [
          { label: 'OS', value: software },
          { label: 'CHIPSET', value: `${chipName} (${arch})` },
          { label: 'CPU', value: cpu },
          { label: 'GPU', value: gpu },
        ],
      },
      { title: 'Memory', items: memoryItems },
      {
        title: 'Camera',
        items: [
          { label: 'REAR ARRAY', value: rearArray },
          { label: 'VIDEO', value: video },
          { label: 'SELFIE', value: selfie },
        ],
      },
      {
        title: 'Battery',
        items: [
          { label: 'CAPACITY', value: `${batteryCapacity} mAh` },
          { label: 'CHARGING', value: chargingSpeed },
        ],
      },
      {
        title: 'Features',
        items: [
          { label: 'SPECIAL', value: raw.feature },
          { label: 'ADDITIONAL', value: raw.notes ?? 'Stereo speakers, in-display fingerprint sensor, NFC' },
        ],
      },
    ],
  };
}

const phones = RAW.map(toPhone);
const ids = new Set(phones.map((phone) => phone.id));
if (ids.size !== phones.length) throw new Error('Duplicate phone ids in catalog source');

writeFileSync(new URL('../data/phones.json', import.meta.url), `${JSON.stringify(phones, null, 2)}\n`);
console.log(`Wrote ${phones.length} devices to data/phones.json`);
