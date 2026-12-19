'use client';

import React from 'react';
import Link from 'next/link';
import { Trophy, ArrowLeftRight, ChevronDown } from 'lucide-react';
import { Phone } from '../types/phone';
import { PHONES } from '../data/phones';
import { PhoneVisual } from './PhoneVisual';
import {
  Winner,
  winnerOf,
  parseBrightnessNits,
  parseResolutionPixels,
  parseRefreshHz,
  parseMaxChargingWatts,
  formatPrice,
} from '../lib/specs';

interface ComparisonArenaProps {
  phoneA: Phone;
  phoneB: Phone;
  onChangePhones: (phoneA: Phone, phoneB: Phone) => void;
}

interface MetricDefinition {
  key: string;
  label: string;
  evaluate: (a: Phone, b: Phone) => Winner;
}

/** Every objectively comparable spec, used for the verdict summary. */
const METRICS: MetricDefinition[] = [
  {
    key: 'dimensions',
    label: 'Dimensions',
    evaluate: (a, b) => winnerOf(a.dimensionDepthMm, b.dimensionDepthMm, false),
  },
  {
    key: 'weight',
    label: 'Weight',
    evaluate: (a, b) => winnerOf(a.weightGrams, b.weightGrams, false),
  },
  {
    key: 'resolution',
    label: 'Display Resolution',
    evaluate: (a, b) =>
      winnerOf(parseResolutionPixels(a.displayResolution), parseResolutionPixels(b.displayResolution), true),
  },
  {
    key: 'refresh',
    label: 'Refresh Rate',
    evaluate: (a, b) => winnerOf(parseRefreshHz(a.displayRefresh), parseRefreshHz(b.displayRefresh), true),
  },
  {
    key: 'brightness',
    label: 'Peak Brightness',
    evaluate: (a, b) =>
      winnerOf(parseBrightnessNits(a.displayBrightness), parseBrightnessNits(b.displayBrightness), true),
  },
  {
    key: 'ram',
    label: 'Base RAM',
    evaluate: (a, b) => winnerOf(a.ramGbs, b.ramGbs, true),
  },
  {
    key: 'camera',
    label: 'Main Camera',
    evaluate: (a, b) => winnerOf(a.cameraMegapixels, b.cameraMegapixels, true),
  },
  {
    key: 'battery',
    label: 'Battery',
    evaluate: (a, b) => winnerOf(a.batteryCapacity, b.batteryCapacity, true),
  },
  {
    key: 'charging',
    label: 'Charging',
    evaluate: (a, b) =>
      winnerOf(parseMaxChargingWatts(a.chargingSpeed), parseMaxChargingWatts(b.chargingSpeed), true),
  },
];

type RowChip = 'pill' | 'chip' | 'plain';

function valueClass(chip: RowChip, highlighted: boolean): string {
  if (highlighted) {
    return 'inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800';
  }
  if (chip === 'plain') return 'inline-block leading-relaxed text-neutral-700';
  if (chip === 'chip') return 'inline-block font-mono text-[11px] text-neutral-700';
  return 'inline-block rounded-md border border-neutral-200/80 bg-neutral-50 px-2.5 py-1 text-neutral-700';
}

interface SpecRowProps {
  label: string;
  a: React.ReactNode;
  b: React.ReactNode;
  winner?: Winner;
  chip?: RowChip;
}

/** One head-to-head row. Only the objectively better side is highlighted. */
function SpecRow({ label, a, b, winner, chip = 'pill' }: SpecRowProps) {
  const aWins = winner === 'a';
  const bWins = winner === 'b';

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 items-center text-[13px] py-3.5 border-b border-neutral-200/80 gap-1.5 md:gap-2">
      <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
        <span className={valueClass(chip, aWins)}>
          {a}
          {aWins && <Trophy className="w-3 h-3 shrink-0 text-emerald-700" aria-label="Winner" />}
        </span>
      </div>
      <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-500 tracking-[0.12em]">
        {label}
      </div>
      <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
        <span className={valueClass(chip, bWins)}>
          {bWins && <Trophy className="w-3 h-3 shrink-0 text-emerald-700" aria-label="Winner" />}
          {b}
        </span>
      </div>
    </div>
  );
}

function CategoryBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500 whitespace-nowrap">
        {children}
      </span>
      <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
    </div>
  );
}

export function ComparisonArena({ phoneA, phoneB, onChangePhones }: ComparisonArenaProps) {
  // The parent owns the pair (it lives in the URL), so the cards can never
  // drift out of sync when the props change while the component is mounted.
  const results = METRICS.map((metric) => ({ ...metric, winner: metric.evaluate(phoneA, phoneB) }));
  const winnerFor = (key: string): Winner =>
    results.find((result) => result.key === key)?.winner ?? 'tie';

  const winsA = results.filter((result) => result.winner === 'a').length;
  const winsB = results.filter((result) => result.winner === 'b').length;
  const ties = results.length - winsA - winsB;
  const leader = winsA === winsB ? null : winsA > winsB ? phoneA : phoneB;
  const categoriesWonBy = (side: Winner) =>
    results.filter((result) => result.winner === side).map((result) => result.label);

  const handleSwap = () => onChangePhones(phoneB, phoneA);

  const handleSelect = (slot: 'a' | 'b', id: string) => {
    const next = PHONES.find((phone) => phone.id === id);
    if (!next) return;

    if (slot === 'a') {
      if (next.id !== phoneB.id) onChangePhones(next, phoneB);
    } else if (next.id !== phoneA.id) {
      onChangePhones(phoneA, next);
    }
  };

  const optionsFor = (other: Phone) => PHONES.filter((phone) => phone.id !== other.id);

  return (
    <div className="w-full pb-20 page-enter">

      {/* Dark Header Banner */}
      <div className="bg-neutral-950 text-white pt-10 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 subtle-grid-dark opacity-40 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            <span>The Arena</span>
            <span className="h-3 w-px bg-neutral-700" aria-hidden="true" />
            <span>Head-to-head</span>
          </div>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.035em] leading-[1.08] text-white max-w-3xl">
            {phoneA.name} <span className="text-neutral-500 font-normal">vs</span> {phoneB.name}
          </h1>
          <p className="mt-3 text-[13px] sm:text-sm text-neutral-400 max-w-xl leading-relaxed">
            A spec-by-spec look at where each device pulls ahead — measured figures only, no marketing scores.
          </p>
        </div>
      </div>

      {/* Main Comparison Sheet */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-12 relative z-20">

        {/* Swap control */}
        <div className="flex justify-center mb-4">
          <button
            type="button"
            onClick={handleSwap}
            title="Swap devices"
            aria-label="Swap devices"
            className="inline-flex items-center gap-2 bg-white hover:border-neutral-400 border border-neutral-200 text-neutral-700 text-xs font-medium px-3.5 py-2 rounded-lg shadow-sm transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Swap devices</span>
          </button>
        </div>

        {/* Device Cards & Middle VS Badge */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

          {/* Middle VS Badge */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-neutral-950 border-4 border-paper items-center justify-center text-white font-mono font-semibold text-[10px] tracking-widest">
            VS
          </div>

          {/* Left Device Card (Phone A) */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-200 relative flex flex-col items-center text-center">

            {/* Device Selector Header */}
            <div className="w-full mb-4">
              <div className="relative">
                <select
                  value={phoneA.id}
                  onChange={(e) => handleSelect('a', e.target.value)}
                  aria-label="Device A"
                  className="w-full bg-neutral-50 hover:border-neutral-400 border border-neutral-200 text-xs font-medium text-neutral-900 rounded-lg px-3.5 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 appearance-none cursor-pointer pr-8 truncate transition-colors"
                >
                  {optionsFor(phoneB).map(p => (
                    <option key={`arena-a-${p.id}`} value={p.id}>{p.name} ({p.brand})</option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              </div>
            </div>

            {/* Visual Render */}
            <div className="w-full max-w-[260px] mx-auto my-2">
              <PhoneVisual phone={phoneA} variant="arena" />
            </div>

            {/* Name & Pricing */}
            <div className="mt-4 space-y-1">
              <h2 className="text-xl font-semibold text-neutral-950 tracking-[-0.02em]">
                {phoneA.name}
              </h2>
              <div className="text-[11px] font-mono text-neutral-500">
                Reference price · {formatPrice(phoneA.price)}
              </div>
            </div>

            <Link
              href={`/phones/${phoneA.id}`}
              className="mt-4 w-full max-w-[190px] inline-flex items-center justify-center bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium py-2.5 rounded-lg transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              Full specifications
            </Link>
          </div>

          {/* Right Device Card (Phone B) */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-200 relative flex flex-col items-center text-center">

            {/* Device Selector Header */}
            <div className="w-full mb-4">
              <div className="relative">
                <select
                  value={phoneB.id}
                  onChange={(e) => handleSelect('b', e.target.value)}
                  aria-label="Device B"
                  className="w-full bg-neutral-50 hover:border-neutral-400 border border-neutral-200 text-xs font-medium text-neutral-900 rounded-lg px-3.5 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 appearance-none cursor-pointer pr-8 truncate transition-colors"
                >
                  {optionsFor(phoneA).map(p => (
                    <option key={`arena-b-${p.id}`} value={p.id}>{p.name} ({p.brand})</option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              </div>
            </div>

            {/* Visual Render */}
            <div className="w-full max-w-[260px] mx-auto my-2">
              <PhoneVisual phone={phoneB} variant="arena" />
            </div>

            {/* Name & Pricing */}
            <div className="mt-4 space-y-1">
              <h2 className="text-xl font-semibold text-neutral-950 tracking-[-0.02em]">
                {phoneB.name}
              </h2>
              <div className="text-[11px] font-mono text-neutral-500">
                Reference price · {formatPrice(phoneB.price)}
              </div>
            </div>

            <Link
              href={`/phones/${phoneB.id}`}
              className="mt-4 w-full max-w-[190px] inline-flex items-center justify-center bg-neutral-50 hover:bg-neutral-100 text-neutral-900 border border-neutral-200 text-xs font-medium py-2.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              Full specifications
            </Link>
          </div>

        </div>

        {/* Verdict */}
        <div className="mb-12 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          <div className="flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
            <Trophy className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            Head-to-head verdict
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4">
            <div
              className={`rounded-xl border px-4 py-4 text-center ${
                leader?.id === phoneA.id ? 'border-emerald-200 bg-emerald-50/70' : 'border-neutral-200 bg-neutral-50'
              }`}
            >
              <div className="text-xs font-medium text-neutral-700 truncate">{phoneA.name}</div>
              <div className="text-3xl font-semibold text-neutral-950 mt-1 tabular-nums tracking-[-0.03em]">{winsA}</div>
              <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-neutral-500 mt-1">Categories won</div>
            </div>

            <div className="text-center text-[10px] font-mono uppercase tracking-[0.16em] text-neutral-400">vs</div>

            <div
              className={`rounded-xl border px-4 py-4 text-center ${
                leader?.id === phoneB.id ? 'border-emerald-200 bg-emerald-50/70' : 'border-neutral-200 bg-neutral-50'
              }`}
            >
              <div className="text-xs font-medium text-neutral-700 truncate">{phoneB.name}</div>
              <div className="text-3xl font-semibold text-neutral-950 mt-1 tabular-nums tracking-[-0.03em]">{winsB}</div>
              <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-neutral-500 mt-1">Categories won</div>
            </div>
          </div>

          <p className="mt-4 text-center text-sm text-neutral-600">
            {leader ? (
              <>
                <span className="font-semibold text-neutral-950">{leader.name}</span> takes the arena, winning{' '}
                {Math.max(winsA, winsB)} of {results.length} comparable specs
                {ties > 0 ? ` (${ties} tied)` : ''}.
              </>
            ) : (
              <>
                Dead heat: both devices win {winsA} of {results.length} comparable specs
                {ties > 0 ? `, with ${ties} tied` : ''}.
              </>
            )}
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-100 text-xs">
            {[
              { phone: phoneA, side: 'a' as Winner },
              { phone: phoneB, side: 'b' as Winner },
            ].map(({ phone, side }) => {
              const categories = categoriesWonBy(side);
              return (
                <div key={`verdict-${side}`}>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500 mb-1.5">
                    {phone.name} wins
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {categories.length > 0 ? (
                      categories.map((category) => (
                        <span
                          key={`verdict-${side}-${category}`}
                          className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800"
                        >
                          {category}
                        </span>
                      ))
                    ) : (
                      <span className="text-neutral-400">None</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Head-to-Head Specification Comparison Rows */}
        <div className="space-y-9">

          {/* CATEGORY: DESIGN & BUILD */}
          <div className="space-y-1">
            <CategoryBadge>Design &amp; build</CategoryBadge>

            <SpecRow
              label="DIMENSIONS"
              a={phoneA.dimensions}
              b={phoneB.dimensions}
              winner={winnerFor('dimensions')}
            />

            <SpecRow
              label="WEIGHT"
              a={`${phoneA.weightGrams} g`}
              b={`${phoneB.weightGrams} g`}
              winner={winnerFor('weight')}
            />

            <SpecRow
              label="CHASSIS & GLASS"
              a={phoneA.materials}
              b={phoneB.materials}
              chip="plain"
            />
          </div>

          {/* CATEGORY: DISPLAY */}
          <div className="space-y-1">
            <CategoryBadge>Display</CategoryBadge>

            {/* Panel type has no objective winner, so it is never highlighted. */}
            <SpecRow
              label="PANEL TYPE"
              a={phoneA.displayType}
              b={phoneB.displayType}
            />

            <SpecRow
              label="RESOLUTION"
              a={phoneA.displayResolution}
              b={phoneB.displayResolution}
              winner={winnerFor('resolution')}
            />

            <SpecRow
              label="REFRESH RATE"
              a={phoneA.displayRefresh}
              b={phoneB.displayRefresh}
              winner={winnerFor('refresh')}
            />

            <SpecRow
              label="PEAK BRIGHTNESS"
              a={phoneA.displayBrightness}
              b={phoneB.displayBrightness}
              winner={winnerFor('brightness')}
            />
          </div>

          {/* CATEGORY: PERFORMANCE */}
          <div className="space-y-1">
            <CategoryBadge>Performance</CategoryBadge>

            <SpecRow
              label="CHIPSET"
              a={`${phoneA.chipset} (${phoneA.chipsetArch})`}
              b={`${phoneB.chipset} (${phoneB.chipsetArch})`}
              chip="chip"
            />

            <SpecRow
              label="BASE RAM"
              a={phoneA.baseRam}
              b={phoneB.baseRam}
              winner={winnerFor('ram')}
            />
          </div>

          {/* CATEGORY: CAMERA */}
          <div className="space-y-1">
            <CategoryBadge>Camera</CategoryBadge>

            <SpecRow
              label="MAIN SENSOR"
              a={phoneA.cameraMainSensor}
              b={phoneB.cameraMainSensor}
              chip="chip"
            />

            <SpecRow
              label="MEGAPIXELS"
              a={`${phoneA.cameraMegapixels} MP`}
              b={`${phoneB.cameraMegapixels} MP`}
              winner={winnerFor('camera')}
            />
          </div>

          {/* CATEGORY: BATTERY & CHARGING */}
          <div className="space-y-1">
            <CategoryBadge>Endurance &amp; charge</CategoryBadge>

            <SpecRow
              label="BATTERY"
              a={`${phoneA.batteryCapacity} mAh`}
              b={`${phoneB.batteryCapacity} mAh`}
              winner={winnerFor('battery')}
            />

            <SpecRow
              label="CHARGING"
              a={phoneA.chargingSpeed}
              b={phoneB.chargingSpeed}
              winner={winnerFor('charging')}
            />
          </div>

        </div>

      </div>
    </div>
  );
}
