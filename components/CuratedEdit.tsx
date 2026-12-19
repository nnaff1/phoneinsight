'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  SlidersHorizontal,
  ArrowUpRight,
  Check,
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Phone } from '../types/phone';
import { PhoneVisual } from './PhoneVisual';
import { formatPrice } from '../lib/specs';

interface CuratedEditProps {
  phones: Phone[];
  onToggleCompare: (phone: Phone) => void;
  compareIds: string[];
}

type SortKey = 'curated' | 'price-asc' | 'price-desc' | 'newest' | 'name';

const CURATED_STATES = ['All', 'Pristine (New)', 'Archive - Flawless', 'Vintage - Excellent'];

/** Reads the wired wattage out of strings like "120W Fast Charge". */
function chargingWatts(phone: Phone): number {
  const match = phone.chargingSpeedShort.match(/(\d+(?:\.\d+)?)\s*W/i);
  return match ? Number.parseFloat(match[1]) : 0;
}

export function CuratedEdit({ phones, onToggleCompare, compareIds }: CuratedEditProps) {
  // Brands are derived from the collection, so every design house in the
  // database is selectable instead of a fixed list.
  const availableBrands = useMemo(
    () => Array.from(new Set(phones.map((phone) => phone.brand))).sort((a, b) => a.localeCompare(b)),
    [phones]
  );

  const [selectedBrands, setSelectedBrands] = useState<string[]>(availableBrands);
  const [selectedState, setSelectedState] = useState<string>('All');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortKey>('curated');
  const [showPlanDetails, setShowPlanDetails] = useState(false);

  const toggleBrand = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      if (selectedBrands.length > 1) {
        setSelectedBrands(selectedBrands.filter((b) => b !== brand));
      }
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const resetFilters = () => {
    setSelectedBrands(availableBrands);
    setSelectedState('All');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('curated');
  };

  const curatedPhones = useMemo(() => {
    const filtered = phones.filter((p) => {
      if (!selectedBrands.includes(p.brand)) return false;
      if (selectedState !== 'All' && p.condition !== selectedState) return false;
      if (minPrice && p.price < Number(minPrice)) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      return true;
    });

    // `filter` preserves the curator's order, which stays the default sort.
    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => b.releaseYear - a.releaseYear);
        break;
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return sorted;
  }, [phones, selectedBrands, selectedState, minPrice, maxPrice, sortBy]);

  /** The device with the highest wired charging wattage in the collection. */
  const fastestCharger = useMemo(
    () =>
      phones.reduce<Phone | null>(
        (best, phone) => (!best || chargingWatts(phone) > chargingWatts(best) ? phone : best),
        null
      ),
    [phones]
  );

  const hasActiveFilters =
    selectedState !== 'All' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    selectedBrands.length !== availableBrands.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 page-enter">

      {/* Top Curated Banners */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

        {/* Main Editorial Hero (Left 8 Cols) */}
        <div className="lg:col-span-8 bg-neutral-100 rounded-2xl p-8 sm:p-10 border border-neutral-200 flex flex-col justify-between relative overflow-hidden min-h-[300px]">
          <div className="subtle-grid absolute inset-0 opacity-70 pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 max-w-lg space-y-4">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
              <span>The Edit</span>
              <span className="h-3 w-px bg-neutral-300" aria-hidden="true" />
              <span>Curated collection</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-neutral-950 leading-[1.04]">
              The <span className="font-serif italic font-normal text-emerald-800">short</span> list.
            </h1>
            <p className="text-[15px] text-neutral-600 leading-7 max-w-md">
              A small, deliberate selection of flagship phones — chosen on engineering, not marketing.
              Filter by brand, condition, or budget.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  const target = document.getElementById('curated-grid');
                  target?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-neutral-950 hover:bg-neutral-800 text-white text-[13px] font-medium px-5 py-3 rounded-lg transition-colors active:scale-[0.98] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                <span>Browse the selection</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="pointer-events-none absolute -right-1 -bottom-7 font-serif italic text-[9rem] leading-none text-neutral-950/[0.06] select-none"
            aria-hidden="true"
          >
            {String(phones.length).padStart(2, '0')}
          </div>
        </div>

        {/* Right 2 Auxiliary Cards (Right 4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-5">

          {/* Card 1: Fastest charging device in the collection */}
          {fastestCharger ? (
            <Link
              href={`/phones/${fastestCharger.id}`}
              className="text-left bg-white rounded-2xl p-6 border border-neutral-200 flex flex-col justify-between h-full group hover:border-neutral-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                    Charge leader
                  </span>
                  <h2 className="text-base font-semibold text-neutral-950 mt-1 tracking-[-0.01em]">
                    Fastest charging
                  </h2>
                </div>
                <div className="w-8 h-8 shrink-0 rounded-lg border border-neutral-200 bg-neutral-50 group-hover:bg-neutral-950 group-hover:border-neutral-950 group-hover:text-white transition-colors flex items-center justify-center text-neutral-600">
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-5">
                <p className="text-[13px] text-neutral-600 leading-relaxed">
                  {`${fastestCharger.name} leads the edit at ${chargingWatts(fastestCharger)} W wired charging.`}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-neutral-900 underline underline-offset-4 decoration-neutral-300 group-hover:decoration-neutral-900">
                  View device
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ) : (
            <div className="text-left bg-white rounded-2xl p-6 border border-neutral-200 flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                  Charge leader
                </span>
                <h2 className="text-base font-semibold text-neutral-950 mt-1 tracking-[-0.01em]">
                  Fastest charging
                </h2>
              </div>
              <div className="mt-5">
                <p className="text-[13px] text-neutral-600">No devices in the collection yet.</p>
              </div>
            </div>
          )}

          {/* Card 2: Editorial standard (factual, no imaginary services) */}
          <div className="bg-neutral-950 text-white rounded-2xl p-6 flex flex-col justify-between h-full">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                Editorial standard
              </span>
              <h2 className="text-base font-semibold text-white mt-1 tracking-[-0.01em]">
                How devices earn a page
              </h2>
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => setShowPlanDetails((open) => !open)}
                aria-expanded={showPlanDetails}
                aria-controls="protection-plan-details"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-300 hover:text-white underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-neutral-950 rounded-sm"
              >
                <span>{showPlanDetails ? 'Hide details' : 'Learn more'}</span>
                {showPlanDetails ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              {showPlanDetails && (
                <ul
                  id="protection-plan-details"
                  className="mt-3 space-y-2 text-[11px] leading-relaxed text-neutral-300 panel-enter"
                >
                  <li className="flex gap-2">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>Every entry is a real retail device with published, comparable specifications.</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>No sponsored placements or paid rankings — ordering follows measured specs.</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>Spec corrections are applied as soon as they are verified against primary sources.</span>
                  </li>
                </ul>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Main Collection with Sidebar Filter */}
      <div id="curated-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-neutral-200 scroll-mt-24">

        {/* Left Refine Sidebar */}
        <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-24 self-start">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-900">
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Refine</span>
          </div>

          {/* DESIGN HOUSE Filters */}
          <div className="space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              Brand
            </div>
            <div className="space-y-2">
              {availableBrands.map((brand) => {
                const count = phones.filter((phone) => phone.brand === brand).length;
                return (
                  <label
                    key={brand}
                    className="flex items-center gap-2.5 text-[13px] text-neutral-700 hover:text-neutral-950 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 rounded border-neutral-300 accent-emerald-700 focus:ring-neutral-900 cursor-pointer"
                    />
                    <span className="flex-1">{brand}</span>
                    <span className="font-mono text-[10px] text-neutral-400 tabular-nums">{count}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* CURATED STATE Filter */}
          <div className="space-y-3 pt-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              Condition
            </div>
            <div className="space-y-2">
              {CURATED_STATES.map((state) => (
                <label
                  key={state}
                  className="flex items-center gap-2.5 text-[13px] text-neutral-700 hover:text-neutral-950 cursor-pointer select-none"
                >
                  <input
                    type="radio"
                    name="curated-state"
                    checked={selectedState === state}
                    onChange={() => setSelectedState(state)}
                    className="w-4 h-4 accent-emerald-700 focus:ring-neutral-900 cursor-pointer"
                  />
                  <span>{state}</span>
                </label>
              ))}
            </div>
          </div>

          {/* PRICE Filter */}
          <div className="space-y-3 pt-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              Price (USD)
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 font-mono" aria-hidden="true">$</span>
                <input
                  type="number"
                  placeholder="Min"
                  aria-label="Minimum price"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-white border border-neutral-200 text-xs pl-6 pr-2 py-1.5 rounded-lg focus:outline-none focus:border-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900/15"
                />
              </div>
              <span className="text-neutral-300" aria-hidden="true">–</span>
              <div className="relative flex-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 font-mono" aria-hidden="true">$</span>
                <input
                  type="number"
                  placeholder="Max"
                  aria-label="Maximum price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-white border border-neutral-200 text-xs pl-6 pr-2 py-1.5 rounded-lg focus:outline-none focus:border-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900/15"
                />
              </div>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs text-neutral-500 hover:text-neutral-950 underline underline-offset-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
            >
              Reset all filters
            </button>
          )}

        </aside>

        {/* Right Gallery Grid */}
        <div className="lg:col-span-9 space-y-6">

          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-neutral-200">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold tabular-nums">
              {curatedPhones.length} {curatedPhones.length === 1 ? 'device' : 'devices'}
            </span>

            <div className="flex items-center gap-2">
              <label htmlFor="curated-sort" className="text-xs text-neutral-500">
                Sort
              </label>
              <div className="relative">
                <select
                  id="curated-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  aria-label="Sort curated collection"
                  className="bg-white hover:border-neutral-400 border border-neutral-200 text-xs font-medium text-neutral-800 rounded-lg pl-3 pr-8 py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 appearance-none cursor-pointer transition-colors"
                >
                  <option value="curated">Curator&apos;s choice</option>
                  <option value="price-asc">Price: Low to high</option>
                  <option value="price-desc">Price: High to low</option>
                  <option value="newest">Newest first</option>
                  <option value="name">Name: A–Z</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Empty State */}
          {curatedPhones.length === 0 && (
            <div className="bg-white border border-dashed border-neutral-300 rounded-2xl p-10 text-center">
              <p className="text-sm font-medium text-neutral-900">No devices match this edit.</p>
              <p className="text-[13px] text-neutral-500 mt-1">
                Widen the brand, condition, or price range.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center gap-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* 3-Column Item Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {curatedPhones.map((phone) => (
              <article
                key={phone.id}
                className="bg-white rounded-2xl border border-neutral-200 p-4 flex flex-col justify-between hover:border-neutral-400 transition-colors group"
              >
                <div>
                  {/* Status Tag */}
                  <div className="mb-2">
                    <span className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] font-semibold text-neutral-600">
                      {phone.statusTag || 'Curated'}
                    </span>
                  </div>

                  {/* Device Render */}
                  <Link
                    href={`/phones/${phone.id}`}
                    aria-label={`View ${phone.name} specifications`}
                    className="block my-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                  >
                    <PhoneVisual phone={phone} variant="card" />
                  </Link>

                  {/* Title & Specs */}
                  <h2 className="text-[15px] font-semibold text-neutral-950 tracking-[-0.01em] group-hover:text-emerald-700 transition-colors">
                    {phone.name}
                  </h2>
                  <p className="text-xs text-neutral-500 mt-1 line-clamp-2 leading-relaxed">
                    {phone.tagline}
                  </p>
                </div>

                {/* Price & Action */}
                <div className="flex items-center justify-between gap-2 pt-4 mt-4 border-t border-neutral-100">
                  <div className="text-sm font-semibold text-neutral-950 font-mono tabular-nums">
                    {formatPrice(phone.price)}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleCompare(phone)}
                      title={compareIds.includes(phone.id) ? 'Remove from comparison' : 'Add to comparison'}
                      aria-pressed={compareIds.includes(phone.id)}
                      aria-label={compareIds.includes(phone.id) ? `Remove ${phone.name} from comparison` : `Add ${phone.name} to comparison`}
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                        compareIds.includes(phone.id)
                          ? 'border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-600'
                          : 'border-neutral-200 hover:border-neutral-900 text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      {compareIds.includes(phone.id) ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <Link
                      href={`/phones/${phone.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-900 hover:text-emerald-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
                    >
                      <span>Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
