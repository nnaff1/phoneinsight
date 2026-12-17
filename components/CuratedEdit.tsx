'use client';

import React, { useState, useMemo } from 'react';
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

interface CuratedEditProps {
  phones: Phone[];
  onSelectPhone: (phone: Phone) => void;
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

export function CuratedEdit({ phones, onSelectPhone, onToggleCompare, compareIds }: CuratedEditProps) {
  // Brands are derived from the collection, so every design house in the
  // database (Xiaomi, Aura, Sony, ...) is selectable instead of a fixed list.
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-in fade-in duration-300">

      {/* Top Curated Banners (Matching Screenshot 5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Main Editorial Hero (Left 8 Cols) */}
        <div className="lg:col-span-8 bg-neutral-100/80 rounded-3xl p-8 sm:p-10 border border-neutral-200/80 flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-4 max-w-lg z-10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 font-semibold">
              THE FLAGSHIP EDIT
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-950 leading-[1.08]">
              Sculpted Power.<br />Absolute Precision.
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Experience the pinnacle of engineering with our meticulously selected flagship devices. Zero compromises.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  const target = document.getElementById('curated-grid');
                  target?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-black hover:bg-neutral-800 text-white text-xs font-semibold px-6 py-3 rounded-full transition-all shadow-sm active:scale-95"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Ambient Background Graphic */}
          <div className="absolute -right-8 -bottom-8 opacity-20 lg:opacity-30 pointer-events-none w-96 h-96 rounded-full bg-gradient-to-tr from-neutral-400 to-neutral-200 blur-2xl"></div>
        </div>

        {/* Right 2 Auxiliary Cards (Right 4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">

          {/* Card 1: Fastest charging device in the collection */}
          <button
            type="button"
            onClick={() => fastestCharger && onSelectPhone(fastestCharger)}
            disabled={!fastestCharger}
            className="text-left bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm flex flex-col justify-between h-full group hover:border-black transition-colors cursor-pointer disabled:cursor-default"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400">
                  CHARGE LEADER
                </span>
                <h3 className="text-lg font-bold text-neutral-900 mt-1">
                  Fastest Charging
                </h3>
              </div>
              <div className="w-10 h-10 shrink-0 rounded-full bg-neutral-100 group-hover:bg-black group-hover:text-white transition-colors flex items-center justify-center text-neutral-700">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs text-neutral-500">
                {fastestCharger
                  ? `${fastestCharger.name} leads the edit at ${chargingWatts(fastestCharger)}W wired charging.`
                  : 'No devices in the collection yet.'}
              </p>
              {fastestCharger && (
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-900 group-hover:underline">
                  View device
                  <ArrowRight className="w-3 h-3" />
                </span>
              )}
            </div>
          </button>

          {/* Card 2: White Glove Protection Plan (Black Card) */}
          <div className="bg-black text-white rounded-3xl p-6 shadow-xl flex flex-col justify-between h-full">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400">
                PREMIUM CARE
              </span>
              <h3 className="text-lg font-bold text-white mt-1">
                White Glove Protection Plan
              </h3>
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => setShowPlanDetails((open) => !open)}
                aria-expanded={showPlanDetails}
                aria-controls="protection-plan-details"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 hover:text-white underline underline-offset-4"
              >
                <span>{showPlanDetails ? 'Hide Details' : 'Learn More'}</span>
                {showPlanDetails ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              {showPlanDetails && (
                <ul
                  id="protection-plan-details"
                  className="mt-3 space-y-2 text-[11px] leading-relaxed text-neutral-300 animate-in fade-in duration-200"
                >
                  <li className="flex gap-2">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" />
                    <span>Two-year accidental damage cover on every curated device.</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" />
                    <span>Free battery service once capacity drops below 80%.</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" />
                    <span>Priority concierge replacements dispatched within 48 hours.</span>
                  </li>
                </ul>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Main Collection with Sidebar Filter (Matching Screenshot 5) */}
      <div id="curated-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-neutral-200/80">

        {/* Left Refine Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center gap-2 text-sm font-black text-neutral-900 uppercase tracking-tight">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Refine</span>
          </div>

          {/* DESIGN HOUSE Filters */}
          <div className="space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              DESIGN HOUSE
            </div>
            <div className="space-y-2">
              {availableBrands.map((brand) => {
                const count = phones.filter((phone) => phone.brand === brand).length;
                return (
                  <label
                    key={brand}
                    className="flex items-center gap-2.5 text-xs text-neutral-800 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 rounded border-neutral-300 text-black focus:ring-black accent-black cursor-pointer"
                    />
                    <span className="flex-1">{brand}</span>
                    <span className="font-mono text-[10px] text-neutral-400">{count}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* CURATED STATE Filter */}
          <div className="space-y-3 pt-2">
            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              CURATED STATE
            </div>
            <div className="space-y-2">
              {CURATED_STATES.map((state) => (
                <label
                  key={state}
                  className="flex items-center gap-2.5 text-xs text-neutral-800 cursor-pointer select-none"
                >
                  <input
                    type="radio"
                    name="curated-state"
                    checked={selectedState === state}
                    onChange={() => setSelectedState(state)}
                    className="w-4 h-4 text-black focus:ring-black accent-black cursor-pointer"
                  />
                  <span>{state}</span>
                </label>
              ))}
            </div>
          </div>

          {/* INVESTMENT PRICE Filter */}
          <div className="space-y-3 pt-2">
            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              INVESTMENT
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 font-mono">$</span>
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-white border border-neutral-200 text-xs pl-7 pr-2 py-1.5 rounded-lg focus:outline-none focus:border-black"
                />
              </div>
              <span className="text-neutral-400">-</span>
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 font-mono">$</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-white border border-neutral-200 text-xs pl-7 pr-2 py-1.5 rounded-lg focus:outline-none focus:border-black"
                />
              </div>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs text-neutral-500 hover:text-black underline font-medium"
            >
              Reset all filters
            </button>
          )}

        </div>

        {/* Right Gallery Grid */}
        <div className="lg:col-span-9 space-y-6">

          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-neutral-200/60">
            <span className="text-xs font-mono uppercase text-neutral-500 font-semibold">
              CURATING {curatedPhones.length} PIECES
            </span>

            <div className="flex items-center gap-2">
              <label htmlFor="curated-sort" className="text-xs text-neutral-700 font-medium">
                Curator&apos;s Choice
              </label>
              <div className="relative">
                <select
                  id="curated-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  aria-label="Sort curated collection"
                  className="bg-white hover:bg-neutral-50 border border-neutral-200 text-xs font-semibold text-neutral-800 rounded-full pl-3 pr-8 py-1.5 focus:outline-none focus:border-black appearance-none cursor-pointer"
                >
                  <option value="curated">Default Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="name">Name: A–Z</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Empty State */}
          {curatedPhones.length === 0 && (
            <div className="bg-white border border-dashed border-neutral-300 rounded-2xl p-10 text-center">
              <p className="text-sm font-semibold text-neutral-900">No pieces match this edit.</p>
              <p className="text-xs text-neutral-500 mt-1">
                Widen the design house, state, or investment range.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center gap-2 bg-black hover:bg-neutral-800 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all active:scale-95"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* 3-Column Item Cards (Matching Screenshot 5) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {curatedPhones.map((phone) => (
              <div
                key={phone.id}
                className="bg-white rounded-2xl border border-neutral-200/80 p-4 flex flex-col justify-between hover:shadow-lg transition-all group"
              >
                <div>
                  {/* Status Badge Tag */}
                  <div className="mb-2">
                    <span className="bg-black text-white text-[9px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full font-bold">
                      {phone.statusTag || 'CURATED'}
                    </span>
                  </div>

                  {/* Device Render */}
                  <div
                    className="cursor-pointer my-3"
                    onClick={() => onSelectPhone(phone)}
                  >
                    <PhoneVisual phone={phone} variant="card" />
                  </div>

                  {/* Title & Specs */}
                  <h3 className="text-base font-bold text-neutral-900 tracking-tight group-hover:text-emerald-600 transition-colors">
                    {phone.name}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                    {phone.baseStorage} Storage. Unlocked. {phone.finishes[0]?.name} Finish.
                  </p>
                </div>

                {/* Price & Acquire Action */}
                <div className="flex items-center justify-between gap-2 pt-4 mt-3 border-t border-neutral-100">
                  <div className="text-sm font-black text-neutral-900 font-mono">
                    {phone.priceFormatted}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleCompare(phone)}
                      title={compareIds.includes(phone.id) ? 'Remove from comparison' : 'Add to comparison'}
                      aria-pressed={compareIds.includes(phone.id)}
                      aria-label={compareIds.includes(phone.id) ? `Remove ${phone.name} from comparison` : `Add ${phone.name} to comparison`}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                        compareIds.includes(phone.id)
                          ? 'border-emerald-500 bg-emerald-500 text-neutral-950 hover:bg-emerald-400'
                          : 'border-neutral-200 hover:border-black text-neutral-600 hover:text-black'
                      }`}
                    >
                      {compareIds.includes(phone.id) ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => onSelectPhone(phone)}
                      className="flex items-center gap-1 text-xs font-semibold text-neutral-900 hover:text-black group-hover:underline"
                    >
                      <span>Acquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
