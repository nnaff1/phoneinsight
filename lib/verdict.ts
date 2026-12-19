import { Phone } from '../types/phone';
import {
  Winner,
  parseBrightnessNits,
  parseMaxChargingWatts,
  parseRefreshHz,
  parseResolutionPixels,
} from './specs';

export type VerdictGroup = 'Display' | 'Camera' | 'Endurance' | 'Performance' | 'Build' | 'Longevity';

export const VERDICT_GROUP_ORDER: VerdictGroup[] = [
  'Display',
  'Camera',
  'Endurance',
  'Performance',
  'Build',
  'Longevity',
];

export interface MetricDefinition {
  key: string;
  label: string;
  group: VerdictGroup;
  /** Relative importance in the weighted verdict. Every weight sums to 100. */
  weight: number;
  higherIsBetter: boolean;
  /** Numeric value used for the comparison; null means the spec is unknown. */
  value: (phone: Phone) => number | null;
  /** How the raw value is shown next to the other device. */
  display: (phone: Phone, value: number) => string;
  /** Short phrase explaining what winning this metric means. */
  advantage: string;
}

function parseSensorSizeInches(value: string): number | null {
  const fraction = value.match(/1\s*\/\s*([\d.]+)\s*"/);
  if (fraction) return 1 / Number(fraction[1]);
  if (/\b1[\s-]?inch\b/i.test(value)) return 1;
  return null;
}

/** Converts telephoto reach to a 35mm-equivalent focal length so x and mm specs compare fairly. */
function parseTelephotoReachMm(value: string): number | null {
  const cleaned = value
    .replace(/\d+(?:\.\d+)?\s*x\s*optical quality/gi, '')
    .replace(/\d+(?:\.\d+)?\s*x\s*super res/gi, '')
    .replace(/\d+(?:\.\d+)?\s*x\s*digital zoom/gi, '');

  const range = cleaned.match(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\s*mm/i);
  if (range) return Number(range[2]);

  const fixed = cleaned.match(/(\d+(?:\.\d+)?)\s*mm/i);
  if (fixed) return Number(fixed[1]);

  const zooms = [...cleaned.matchAll(/(\d+(?:\.\d+)?)\s*x/gi)].map((match) => Number(match[1]));
  return zooms.length > 0 ? Math.max(...zooms) * 24 : null;
}

function parseStorageGb(value: string): number | null {
  const match = value.match(/(\d+)\s*(TB|GB)\b/i);
  if (!match) return null;
  return match[2].toUpperCase() === 'TB' ? Number(match[1]) * 1024 : Number(match[1]);
}

function parseSupportYears(value: string): number | null {
  const years = [...value.matchAll(/(\d+)\+?\s*Years?/gi)].map((match) => Number(match[1]));
  return years.length > 0 ? Math.max(...years) : null;
}

function sensorLabel(phone: Phone): string {
  return phone.cameraMainSensor.match(/(1\s*\/\s*[\d.]+\s*")|(1[\s-]?inch)/i)?.[0] ?? '—';
}

function zoomLabel(value: number): string {
  const zoom = Math.round((value / 24) * 10) / 10;
  return `${zoom}x`;
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

/** Every objectively comparable spec, grouped and weighted for the verdict. */
export const COMPARE_METRICS: MetricDefinition[] = [
  {
    key: 'resolution',
    label: 'Display resolution',
    group: 'Display',
    weight: 6,
    higherIsBetter: true,
    value: (phone) => parseResolutionPixels(phone.displayResolution),
    display: (phone) => phone.displayResolution.replace(/\s*pixels?/i, '').replace(/\s*[x×]\s*/i, ' × '),
    advantage: 'Sharper display',
  },
  {
    key: 'refresh',
    label: 'Refresh rate',
    group: 'Display',
    weight: 6,
    higherIsBetter: true,
    value: (phone) => parseRefreshHz(phone.displayRefresh),
    display: (phone) => phone.displayRefresh.split('(')[0].trim(),
    advantage: 'Faster refresh',
  },
  {
    key: 'brightness',
    label: 'Peak brightness',
    group: 'Display',
    weight: 10,
    higherIsBetter: true,
    value: (phone) => parseBrightnessNits(phone.displayBrightness),
    display: (_phone, value) => `${formatNumber(value)} nits`,
    advantage: 'Brighter panel',
  },
  {
    key: 'sensor',
    label: 'Main sensor size',
    group: 'Camera',
    weight: 10,
    higherIsBetter: true,
    value: (phone) => parseSensorSizeInches(phone.cameraMainSensor),
    display: (phone) => sensorLabel(phone),
    advantage: 'Larger main sensor',
  },
  {
    key: 'telephoto',
    label: 'Telephoto reach',
    group: 'Camera',
    weight: 9,
    higherIsBetter: true,
    value: (phone) => parseTelephotoReachMm(phone.cameraOpticalZoom),
    display: (_phone, value) => zoomLabel(value),
    advantage: 'Longer telephoto reach',
  },
  {
    key: 'camera',
    label: 'Main camera resolution',
    group: 'Camera',
    weight: 5,
    higherIsBetter: true,
    value: (phone) => phone.cameraMegapixels,
    display: (_phone, value) => `${value} MP`,
    advantage: 'Higher-resolution main camera',
  },
  {
    key: 'battery',
    label: 'Battery capacity',
    group: 'Endurance',
    weight: 10,
    higherIsBetter: true,
    value: (phone) => phone.batteryCapacity,
    display: (_phone, value) => `${formatNumber(value)} mAh`,
    advantage: 'Bigger battery',
  },
  {
    key: 'charging',
    label: 'Charging speed',
    group: 'Endurance',
    weight: 10,
    higherIsBetter: true,
    value: (phone) => parseMaxChargingWatts(phone.chargingSpeed),
    display: (_phone, value) => `${value} W`,
    advantage: 'Faster charging',
  },
  {
    key: 'ram',
    label: 'Base RAM',
    group: 'Performance',
    weight: 9,
    higherIsBetter: true,
    value: (phone) => phone.ramGbs,
    display: (_phone, value) => `${value} GB`,
    advantage: 'More base RAM',
  },
  {
    key: 'storage',
    label: 'Base storage',
    group: 'Performance',
    weight: 7,
    higherIsBetter: true,
    value: (phone) => parseStorageGb(phone.baseStorage),
    display: (phone, value) => `${formatNumber(value)} GB`,
    advantage: 'More base storage',
  },
  {
    key: 'weight',
    label: 'Weight',
    group: 'Build',
    weight: 4,
    higherIsBetter: false,
    value: (phone) => phone.weightGrams,
    display: (_phone, value) => `${value} g`,
    advantage: 'Lighter body',
  },
  {
    key: 'dimensions',
    label: 'Thickness',
    group: 'Build',
    weight: 4,
    higherIsBetter: false,
    value: (phone) => phone.dimensionDepthMm,
    display: (_phone, value) => `${value.toFixed(2)} mm`,
    advantage: 'Slimmer frame',
  },
  {
    key: 'software',
    label: 'Software support',
    group: 'Longevity',
    weight: 10,
    higherIsBetter: true,
    value: (phone) => parseSupportYears(phone.osUpdates),
    display: (_phone, value) => `${value} years`,
    advantage: 'Longer software support',
  },
];

export interface CompareMetricResult extends MetricDefinition {
  aValue: number | null;
  bValue: number | null;
  aLabel: string;
  bLabel: string;
  winner: Winner;
  /** Weighted points awarded to each side; ties split the weight evenly. */
  pointsA: number;
  pointsB: number;
}

export interface CompareGroupResult {
  group: VerdictGroup;
  weight: number;
  scoreA: number;
  scoreB: number;
  winner: Winner;
  metrics: CompareMetricResult[];
  /** One or two plain-language reasons behind the group result. */
  highlights: string[];
}

export interface CompareVerdict {
  results: CompareMetricResult[];
  groups: CompareGroupResult[];
  totalWeight: number;
  /** Normalised 0–100 scores; always add up to 100. */
  scoreA: number;
  scoreB: number;
  /** Metric-level counts, kept for secondary summaries and tests. */
  winsA: number;
  winsB: number;
  ties: number;
  leader: Winner;
  winnerFor: (key: string) => Winner;
  /** Group labels won by a side, e.g. ["Display", "Camera"]. */
  categoriesWonBy: (side: Winner) => string[];
}

/**
 * Scores a head-to-head pair with category weighting instead of a raw metric
 * count, then explains each category using the measurable specs behind it.
 */
export function computeCompareVerdict(phoneA: Phone, phoneB: Phone): CompareVerdict {
  const results: CompareMetricResult[] = COMPARE_METRICS.map((metric) => {
    const aValue = metric.value(phoneA);
    const bValue = metric.value(phoneB);

    let winner: Winner = 'tie';
    if (aValue != null && bValue != null && aValue !== bValue) {
      winner = (metric.higherIsBetter ? aValue > bValue : aValue < bValue) ? 'a' : 'b';
    }

    const pointsA = winner === 'a' ? metric.weight : winner === 'tie' ? metric.weight / 2 : 0;

    return {
      ...metric,
      aValue,
      bValue,
      aLabel: aValue == null ? '—' : metric.display(phoneA, aValue),
      bLabel: bValue == null ? '—' : metric.display(phoneB, bValue),
      winner,
      pointsA,
      pointsB: metric.weight - pointsA,
    };
  });

  const totalWeight = results.reduce((sum, result) => sum + result.weight, 0);
  const rawScoreA = results.reduce((sum, result) => sum + result.pointsA, 0);
  const scoreA = Math.round((rawScoreA / totalWeight) * 100);
  const scoreB = 100 - scoreA;

  const winsA = results.filter((result) => result.winner === 'a').length;
  const winsB = results.filter((result) => result.winner === 'b').length;
  const ties = results.length - winsA - winsB;

  const groups: CompareGroupResult[] = VERDICT_GROUP_ORDER.map((group) => {
    const metrics = results.filter((result) => result.group === group);
    const weight = metrics.reduce((sum, metric) => sum + metric.weight, 0);
    const groupScoreA = metrics.reduce((sum, metric) => sum + metric.pointsA, 0);
    const groupScoreB = metrics.reduce((sum, metric) => sum + metric.pointsB, 0);
    const winner: Winner =
      groupScoreA === groupScoreB ? 'tie' : groupScoreA > groupScoreB ? 'a' : 'b';

    const highlights =
      winner === 'tie'
        ? ['Evenly matched on the measurable specs']
        : metrics
            .filter((metric) => metric.winner === winner)
            .sort((a, b) => b.weight - a.weight)
            .slice(0, 2)
            .map((metric) => {
              const winnerLabel = winner === 'a' ? metric.aLabel : metric.bLabel;
              const otherLabel = winner === 'a' ? metric.bLabel : metric.aLabel;
              return `${metric.advantage} · ${winnerLabel} vs ${otherLabel}`;
            });

    return {
      group,
      weight,
      scoreA: groupScoreA,
      scoreB: groupScoreB,
      winner,
      metrics,
      highlights,
    };
  });

  const leader: Winner = scoreA === scoreB ? 'tie' : scoreA > scoreB ? 'a' : 'b';

  return {
    results,
    groups,
    totalWeight,
    scoreA,
    scoreB,
    winsA,
    winsB,
    ties,
    leader,
    winnerFor: (key) => results.find((result) => result.key === key)?.winner ?? 'tie',
    categoriesWonBy: (side) =>
      groups.filter((group) => group.winner === side).map((group) => group.group),
  };
}
