'use client';

import React from 'react';
import Link from 'next/link';
import { Trophy, ArrowLeftRight, ChevronDown } from 'lucide-react';
import { Phone } from '../types/phone';
import { PHONES } from '../data/phones';
import { PhoneVisual } from './PhoneVisual';
import { Winner, formatPrice } from '../lib/specs';
import { computeCompareVerdict } from '../lib/verdict';

interface ComparisonArenaProps {
  phoneA: Phone;
  phoneB: Phone;
  onChangePhones: (phoneA: Phone, phoneB: Phone) => void;
}

type RowChip = 'pill' | 'chip' | 'plain';

function formatPoints(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function valueClass(chip: RowChip, highlighted: boolean): string {
  if (highlighted) {
    const family = chip === 'chip' ? 'font-mono text-[11.5px]' : 'text-[13px]';
    return `inline-flex max-w-full items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 ${family} font-medium leading-5 text-emerald-900 ring-1 ring-inset ring-emerald-600/15`;
  }
  if (chip === 'plain') return 'inline-block max-w-full py-1.5 text-[13px] leading-5 text-neutral-600';
  if (chip === 'chip') return 'inline-block max-w-full py-1.5 font-mono text-[11.5px] leading-5 text-neutral-600';
  return 'inline-block max-w-full py-1.5 text-[13px] leading-5 text-neutral-700';
}

interface SpecRowProps {
  label: string;
  a: React.ReactNode;
  b: React.ReactNode;
  winner?: Winner;
  chip?: RowChip;
}

/** One head-to-head row. Only the objectively better side gets a highlight. */
function SpecRow({ label, a, b, winner, chip = 'pill' }: SpecRowProps) {
  const aWins = winner === 'a';
  const bWins = winner === 'b';

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-b border-neutral-100 px-4 py-3 text-[13px] last:border-b-0 sm:px-5 md:grid-cols-[minmax(0,1fr)_190px_minmax(0,1fr)] md:items-center md:gap-x-5 md:gap-y-0 md:py-3">
      <div className="col-span-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500 md:order-2 md:col-span-1 md:text-center">
        {label}
      </div>
      <div className="order-3 flex min-w-0 justify-start md:order-1 md:justify-end md:text-right">
        <span className={valueClass(chip, aWins)}>
          {a}
          {aWins && <Trophy className="h-3 w-3 shrink-0 text-emerald-700" aria-label="Winner" />}
        </span>
      </div>
      <div className="order-4 flex min-w-0 justify-start md:order-3">
        <span className={valueClass(chip, bWins)}>
          {bWins && <Trophy className="h-3 w-3 shrink-0 text-emerald-700" aria-label="Winner" />}
          {b}
        </span>
      </div>
    </div>
  );
}

function CategoryBadge({ children, points }: { children: React.ReactNode; points?: number }) {
  return (
    <div className="flex items-center gap-3 border-y border-neutral-200/80 bg-neutral-50/80 px-4 py-2.5 sm:px-5">
      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-700 whitespace-nowrap">
        {children}
      </span>
      <span className="h-px flex-1 bg-neutral-200/80" aria-hidden="true" />
      {points != null && (
        <span className="font-mono text-[10px] tabular-nums text-neutral-400 whitespace-nowrap">{points} pts</span>
      )}
    </div>
  );
}

export function ComparisonArena({ phoneA, phoneB, onChangePhones }: ComparisonArenaProps) {
  // The parent owns the pair (it lives in the URL), so the cards can never
  // drift out of sync when the props change while the component is mounted.
  const verdict = computeCompareVerdict(phoneA, phoneB);
  const { results, groups, scoreA, scoreB, winsA, winsB, ties, winnerFor } = verdict;
  const leader = verdict.leader === 'a' ? phoneA : verdict.leader === 'b' ? phoneB : null;
  const leaderGroups = groups.filter((group) => group.winner === verdict.leader).map((group) => group.group);
  const groupSummary =
    leaderGroups.length > 1
      ? `${leaderGroups.slice(0, -1).join(', ')} and ${leaderGroups[leaderGroups.length - 1]}`
      : leaderGroups[0] ?? '';
  const groupPoints: Record<string, number> = Object.fromEntries(
    groups.map((group) => [group.group, group.weight])
  );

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
          <p className="mx-auto mt-2 max-w-xl text-center text-[11px] leading-5 text-neutral-500">
            Weighted across display, camera, endurance, performance, build and software support. Ties split evenly.
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-stretch gap-4">
            {[
              { phone: phoneA, side: 'a' as const, score: scoreA },
              { phone: phoneB, side: 'b' as const, score: scoreB },
            ].map(({ phone, side, score }) => {
              const isLeader = leader?.id === phone.id;
              return (
                <div
                  key={`verdict-score-${side}`}
                  className={`rounded-xl border px-4 py-4 text-center ${
                    isLeader ? 'border-emerald-200 bg-emerald-50/70' : 'border-neutral-200 bg-neutral-50'
                  }`}
                >
                  <div className="text-xs font-medium text-neutral-700 truncate">{phone.name}</div>
                  <div className="mt-1 flex items-baseline justify-center gap-1">
                    <span className="text-3xl font-semibold text-neutral-950 tabular-nums tracking-[-0.03em]">
                      {score}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400">/ 100</span>
                  </div>
                  <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.12em] text-neutral-500">
                    Weighted score
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-200/80" aria-hidden="true">
                    <div
                      className={`h-full rounded-full ${isLeader ? 'bg-emerald-600' : 'bg-neutral-400'}`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              );
            }).flatMap((card, index) => {
              if (index === 0) {
                return [
                  card,
                  <div
                    key="verdict-vs"
                    className="self-center text-center font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400"
                  >
                    vs
                  </div>,
                ];
              }
              return [card];
            })}
          </div>

          <p className="mt-4 text-center text-sm text-neutral-600">
            {leader ? (
              <>
                <span className="font-semibold text-neutral-950">{leader.name}</span> takes the arena{' '}
                {Math.max(scoreA, scoreB)}–{Math.min(scoreA, scoreB)}
                {groupSummary ? <>, leading on {groupSummary}</> : null}. It wins{' '}
                {Math.max(winsA, winsB)} of {results.length} measurable specs
                {ties > 0 ? ` (${ties} tied)` : ''}.
              </>
            ) : (
              <>
                Dead heat at {scoreA}–{scoreB}. Both devices win {winsA} of {results.length} measurable specs
                {ties > 0 ? `, with ${ties} tied` : ''}.
              </>
            )}
          </p>

          <div className="mt-5 border-t border-neutral-100 pt-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                Where it was decided
              </span>
              <span className="font-mono text-[10px] text-neutral-400">Weighted points</span>
            </div>

            <div className="mt-1 divide-y divide-neutral-100">
              {groups.map((group) => {
                const groupLeader = group.winner === 'tie' ? null : group.winner === 'a' ? phoneA : phoneB;
                return (
                  <div
                    key={`verdict-group-${group.group}`}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-700">
                          {group.group}
                        </span>
                        <span className="text-[10px] text-neutral-400 tabular-nums">{group.weight} pts</span>
                      </div>
                      <p className="mt-1 text-[12px] leading-5 text-neutral-500 line-clamp-2">
                        {group.highlights.join(' · ')}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <div
                        className={`text-[11px] font-medium ${
                          groupLeader ? 'text-emerald-800' : 'text-neutral-500'
                        }`}
                      >
                        {groupLeader ? groupLeader.name : 'Even'}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] tabular-nums text-neutral-400">
                        {formatPoints(group.scoreA)} – {formatPoints(group.scoreB)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Head-to-Head Specification Comparison Rows */}
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          {/* Column headers */}
          <div className="grid grid-cols-2 items-center gap-3 px-4 py-3.5 sm:px-5 md:grid-cols-[minmax(0,1fr)_190px_minmax(0,1fr)] md:gap-x-5">
            <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-neutral-900 md:justify-end">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: phoneA.finishes[0]?.hex ?? '#a3a3a3' }}
                aria-hidden="true"
              />
              <span className="truncate">{phoneA.name}</span>
            </div>
            <div className="hidden text-center font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400 md:block">
              Spec
            </div>
            <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-neutral-900">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: phoneB.finishes[0]?.hex ?? '#a3a3a3' }}
                aria-hidden="true"
              />
              <span className="truncate">{phoneB.name}</span>
            </div>
          </div>

          {/* CATEGORY: DESIGN & BUILD */}
          <section>
            <CategoryBadge points={groupPoints.Build}>Design &amp; build</CategoryBadge>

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
          </section>

          {/* CATEGORY: DISPLAY */}
          <section>
            <CategoryBadge points={groupPoints.Display}>Display</CategoryBadge>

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
          </section>

          {/* CATEGORY: PERFORMANCE */}
          <section>
            <CategoryBadge points={groupPoints.Performance}>Performance</CategoryBadge>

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

            <SpecRow
              label="BASE STORAGE"
              a={phoneA.baseStorage}
              b={phoneB.baseStorage}
              winner={winnerFor('storage')}
            />
          </section>

          {/* CATEGORY: CAMERA */}
          <section>
            <CategoryBadge points={groupPoints.Camera}>Camera</CategoryBadge>

            <SpecRow
              label="MAIN SENSOR"
              a={phoneA.cameraMainSensor}
              b={phoneB.cameraMainSensor}
              chip="chip"
              winner={winnerFor('sensor')}
            />

            <SpecRow
              label="MEGAPIXELS"
              a={`${phoneA.cameraMegapixels} MP`}
              b={`${phoneB.cameraMegapixels} MP`}
              winner={winnerFor('camera')}
            />

            <SpecRow
              label="TELEPHOTO REACH"
              a={phoneA.cameraOpticalZoom}
              b={phoneB.cameraOpticalZoom}
              winner={winnerFor('telephoto')}
            />
          </section>

          {/* CATEGORY: BATTERY & CHARGING */}
          <section>
            <CategoryBadge points={groupPoints.Endurance}>Endurance &amp; charge</CategoryBadge>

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
          </section>

          {/* CATEGORY: LONGEVITY */}
          <section>
            <CategoryBadge points={groupPoints.Longevity}>Longevity</CategoryBadge>

            <SpecRow
              label="SOFTWARE SUPPORT"
              a={phoneA.osUpdates}
              b={phoneB.osUpdates}
              winner={winnerFor('software')}
            />
          </section>

        </div>

      </div>
    </div>
  );
}
