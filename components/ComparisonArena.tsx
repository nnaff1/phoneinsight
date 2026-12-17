'use client';

import React from 'react';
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
} from '../lib/specs';

interface ComparisonArenaProps {
  phoneA: Phone;
  phoneB: Phone;
  onChangePhones: (phoneA: Phone, phoneB: Phone) => void;
  onSelectPhone: (phone: Phone) => void;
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
    return 'inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200';
  }
  if (chip === 'plain') return 'inline-block';
  if (chip === 'chip') return 'inline-block px-3 py-1 rounded-full bg-neutral-100 font-mono';
  return 'inline-block px-3 py-1 rounded-full bg-neutral-50 text-neutral-700';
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
    <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
      <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
        <span className={valueClass(chip, aWins)}>
          {a}
          {aWins && <Trophy className="w-3 h-3 inline ml-1.5 text-emerald-600" aria-label="Winner" />}
        </span>
      </div>
      <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
        {label}
      </div>
      <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
        <span className={valueClass(chip, bWins)}>
          {bWins && <Trophy className="w-3 h-3 inline mr-1.5 text-emerald-600" aria-label="Winner" />}
          {b}
        </span>
      </div>
    </div>
  );
}

function CategoryBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center">
      <span className="bg-black text-white text-[11px] font-mono tracking-widest font-bold uppercase px-6 py-1.5 rounded-full shadow-sm">
        {children}
      </span>
    </div>
  );
}

export function ComparisonArena({ phoneA, phoneB, onChangePhones, onSelectPhone }: ComparisonArenaProps) {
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
    <div className="w-full pb-20 animate-in fade-in duration-300">
      
      {/* Dark Header Banner (Matching Screenshot 3) */}
      <div className="bg-gradient-to-b from-black via-neutral-950 to-black text-white pt-16 pb-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 subtle-grid-dark opacity-30 pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-2">
          <h1 className="text-4xl sm:text-6xl font-black tracking-wider text-white">
            THE ARENA
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 tracking-wide font-medium">
            Head-to-head comparison of technical superiority.
          </p>
        </div>
      </div>

      {/* Main Comparison Sheet */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-10 relative z-20">
        
        {/* Swap control: one explicit action that really exchanges both slots */}
        <div className="flex justify-center mb-4">
          <button
            type="button"
            onClick={handleSwap}
            title="Swap devices"
            aria-label="Swap devices"
            className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-700 text-xs font-semibold px-4 py-2 rounded-full shadow-sm transition-colors active:scale-95"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Swap devices</span>
          </button>
        </div>

        {/* Device Cards & Middle VS Badge */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-8">
          
          {/* Middle VS Badge */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-neutral-900 border-2 border-white shadow-xl items-center justify-center text-white font-black text-xs">
            VS
          </div>

          {/* Left Device Card (Phone A) */}
          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-lg relative flex flex-col items-center text-center">
            
            {/* Device Selector Header */}
            <div className="w-full mb-4">
              <div className="relative">
                <select
                  value={phoneA.id}
                  onChange={(e) => handleSelect('a', e.target.value)}
                  aria-label="Device A"
                  className="w-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-xs font-semibold text-neutral-900 rounded-full px-4 py-2 focus:outline-none appearance-none cursor-pointer pr-8 truncate"
                >
                  {optionsFor(phoneB).map(p => (
                    <option key={`arena-a-${p.id}`} value={p.id}>{p.name} ({p.brand})</option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Visual Render */}
            <div className="w-full max-w-[260px] mx-auto my-2">
              <PhoneVisual phone={phoneA} variant="arena" />
            </div>

            {/* Name & Pricing */}
            <div className="mt-4 space-y-1">
              <h2 className="text-xl font-black text-neutral-900 tracking-tight">
                {phoneA.name}
              </h2>
              <div className="text-xs font-mono text-neutral-500">
                Starting at {phoneA.priceFormatted}
              </div>
            </div>

            <button
              onClick={() => onSelectPhone(phoneA)}
              className="mt-4 w-full max-w-[180px] bg-black hover:bg-neutral-800 text-white text-xs font-semibold py-2.5 rounded-full transition-all shadow-sm active:scale-95"
            >
              Explore Full Specs
            </button>
          </div>

          {/* Right Device Card (Phone B) */}
          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-lg relative flex flex-col items-center text-center">
            
            {/* Device Selector Header */}
            <div className="w-full mb-4">
              <div className="relative">
                <select
                  value={phoneB.id}
                  onChange={(e) => handleSelect('b', e.target.value)}
                  aria-label="Device B"
                  className="w-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-xs font-semibold text-neutral-900 rounded-full px-4 py-2 focus:outline-none appearance-none cursor-pointer pr-8 truncate"
                >
                  {optionsFor(phoneA).map(p => (
                    <option key={`arena-b-${p.id}`} value={p.id}>{p.name} ({p.brand})</option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Visual Render */}
            <div className="w-full max-w-[260px] mx-auto my-2">
              <PhoneVisual phone={phoneB} variant="arena" />
            </div>

            {/* Name & Pricing */}
            <div className="mt-4 space-y-1">
              <h2 className="text-xl font-black text-neutral-900 tracking-tight">
                {phoneB.name}
              </h2>
              <div className="text-xs font-mono text-neutral-500">
                Starting at {phoneB.priceFormatted}
              </div>
            </div>

            <button
              onClick={() => onSelectPhone(phoneB)}
              className="mt-4 w-full max-w-[180px] bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 text-xs font-semibold py-2.5 rounded-full transition-all"
            >
              Explore Full Specs
            </button>
          </div>

        </div>

        {/* Verdict: the summary that was missing from the arena */}
        <div className="mb-12 rounded-3xl border border-neutral-200 bg-white shadow-lg p-6 sm:p-8">
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono uppercase tracking-widest text-neutral-500">
            <Trophy className="w-3.5 h-3.5 text-emerald-600" />
            Head-to-Head Verdict
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4">
            <div
              className={`rounded-2xl border px-4 py-4 text-center ${
                leader?.id === phoneA.id ? 'border-emerald-200 bg-emerald-50' : 'border-neutral-200 bg-neutral-50'
              }`}
            >
              <div className="text-xs font-semibold text-neutral-700 truncate">{phoneA.name}</div>
              <div className="text-3xl font-black text-neutral-900 mt-1">{winsA}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Categories won</div>
            </div>

            <div className="text-center text-[10px] font-mono uppercase tracking-widest text-neutral-400">vs</div>

            <div
              className={`rounded-2xl border px-4 py-4 text-center ${
                leader?.id === phoneB.id ? 'border-emerald-200 bg-emerald-50' : 'border-neutral-200 bg-neutral-50'
              }`}
            >
              <div className="text-xs font-semibold text-neutral-700 truncate">{phoneB.name}</div>
              <div className="text-3xl font-black text-neutral-900 mt-1">{winsB}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Categories won</div>
            </div>
          </div>

          <p className="mt-4 text-center text-sm text-neutral-700">
            {leader ? (
              <>
                <span className="font-semibold text-neutral-900">{leader.name}</span> takes the arena, winning{' '}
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
                  <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 mb-1.5">
                    {phone.name} wins
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {categories.length > 0 ? (
                      categories.map((category) => (
                        <span
                          key={`verdict-${side}-${category}`}
                          className="bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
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

        {/* Head-to-Head Specification Comparison Rows (Screenshot 3 Style) */}
        <div className="space-y-8">
          
          {/* CATEGORY: DESIGN & BUILD */}
          <div className="space-y-3">
            <CategoryBadge>DESIGN &amp; BUILD</CategoryBadge>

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
          <div className="space-y-3 pt-4">
            <CategoryBadge>DISPLAY</CategoryBadge>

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
          <div className="space-y-3 pt-4">
            <CategoryBadge>PERFORMANCE</CategoryBadge>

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
          <div className="space-y-3 pt-4">
            <CategoryBadge>CAMERA</CategoryBadge>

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
          <div className="space-y-3 pt-4">
            <CategoryBadge>ENDURANCE &amp; CHARGE</CategoryBadge>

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
