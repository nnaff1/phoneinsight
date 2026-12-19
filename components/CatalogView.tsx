'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeftRight, ChevronDown, X, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { Phone } from '../types/phone';
import { PhoneVisual } from './PhoneVisual';
import { formatPrice } from '../lib/specs';

interface CatalogViewProps {
  phones: Phone[];
  onToggleCompare: (phone: Phone) => void;
  compareIds: string[];
}

const SELECT_CLASS =
  'bg-white hover:border-neutral-400 border border-neutral-200 text-xs font-medium text-neutral-800 rounded-lg pl-3.5 pr-8 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 appearance-none cursor-pointer transition-colors';

export function CatalogView({ phones, onToggleCompare, compareIds }: CatalogViewProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('All');
  const [selectedRam, setSelectedRam] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'latest' | 'price-asc' | 'price-desc'>('latest');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 4;

  // Derived from the collection so a newly added brand is filterable immediately.
  const brands = useMemo(
    () => ['All', ...Array.from(new Set(phones.map((phone) => phone.brand))).sort((a, b) => a.localeCompare(b))],
    [phones]
  );

  // Filtered & sorted phones
  const filteredPhones = useMemo(() => {
    return phones
      .filter(p => {
        if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
        if (selectedPriceRange === 'under800' && p.price >= 800) return false;
        if (selectedPriceRange === '800to1100' && (p.price < 800 || p.price > 1100)) return false;
        if (selectedPriceRange === 'over1100' && p.price <= 1100) return false;
        if (selectedRam === '8gb' && p.ramGbs !== 8) return false;
        if (selectedRam === '12gb+' && p.ramGbs < 12) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return b.releaseYear - a.releaseYear;
      });
  }, [phones, selectedBrand, selectedPriceRange, selectedRam, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredPhones.length / itemsPerPage));
  // Filters can shrink the result set while a later page is open: clamp instead of rendering an empty grid.
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPhones = filteredPhones.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);

  const clearAllFilters = () => {
    setSelectedBrand('All');
    setSelectedPriceRange('All');
    setSelectedRam('All');
    setCurrentPage(1);
  };

  const hasActiveFilters = selectedBrand !== 'All' || selectedPriceRange !== 'All' || selectedRam !== 'All';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 page-enter">

      {/* Title & Subtitle */}
      <div className="max-w-2xl space-y-2.5">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
          Database
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-neutral-950">
          Smartphone catalog
        </h1>
        <p className="text-[15px] text-neutral-600 leading-7">
          Curated specifications and detailed technical breakdowns of current flagship devices.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="pt-1 border-b border-neutral-200 pb-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">

          {/* Left Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-2.5">

            {/* Brand Dropdown */}
            <div className="relative">
              <select
                value={selectedBrand}
                aria-label="Filter by brand"
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  setCurrentPage(1);
                }}
                className={SELECT_CLASS}
              >
                <option value="All">Brand: All</option>
                {brands.filter(b => b !== 'All').map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            </div>

            {/* Price Range Dropdown */}
            <div className="relative">
              <select
                value={selectedPriceRange}
                aria-label="Filter by price range"
                onChange={(e) => {
                  setSelectedPriceRange(e.target.value);
                  setCurrentPage(1);
                }}
                className={SELECT_CLASS}
              >
                <option value="All">Price range: All</option>
                <option value="under800">Under $800</option>
                <option value="800to1100">$800 – $1,100</option>
                <option value="over1100">$1,100+</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            </div>

            {/* RAM Dropdown */}
            <div className="relative">
              <select
                value={selectedRam}
                aria-label="Filter by RAM"
                onChange={(e) => {
                  setSelectedRam(e.target.value);
                  setCurrentPage(1);
                }}
                className={SELECT_CLASS}
              >
                <option value="All">RAM / storage: All</option>
                <option value="8gb">8 GB RAM</option>
                <option value="12gb+">12 GB+ RAM</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            </div>

            {/* Active Filter Chip */}
            {selectedBrand !== 'All' && (
              <div className="inline-flex items-center gap-1.5 bg-neutral-950 text-white text-[11px] font-medium px-2.5 py-1.5 rounded-md">
                <span>Brand: {selectedBrand}</span>
                <button
                  type="button"
                  onClick={() => { setSelectedBrand('All'); setCurrentPage(1); }}
                  aria-label="Clear brand filter"
                  className="hover:opacity-75 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs text-neutral-500 hover:text-neutral-950 underline underline-offset-4 font-medium ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
              >
                Clear all
              </button>
            )}

          </div>

          {/* Right Results Count & Sort Dropdown */}
          <div className="flex items-center gap-4 text-xs">
            <span className="text-neutral-500 font-mono text-[11px] tabular-nums">
              {filteredPhones.length} {filteredPhones.length === 1 ? 'result' : 'results'}
            </span>
            <div className="relative">
              <select
                value={sortBy}
                aria-label="Sort catalog"
                onChange={(e) => {
                  setSortBy(e.target.value as 'latest' | 'price-asc' | 'price-desc');
                  setCurrentPage(1);
                }}
                className={SELECT_CLASS}
              >
                <option value="latest">Latest releases</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            </div>
          </div>

        </div>
      </div>

      {/* Empty State */}
      {filteredPhones.length === 0 && (
        <div className="bg-white border border-dashed border-neutral-300 rounded-2xl p-10 text-center">
          <p className="text-sm font-medium text-neutral-900">No devices match those filters.</p>
          <p className="text-[13px] text-neutral-500 mt-1">Try widening the brand, price, or RAM range.</p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-4 inline-flex items-center gap-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {paginatedPhones.map((phone) => (
          <article
            key={phone.id}
            className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-5 sm:gap-6 transition-colors hover:border-neutral-400"
          >
            {/* Left Thumbnail */}
            <div className="w-full sm:w-44 sm:h-48 shrink-0">
              <PhoneVisual phone={phone} variant="card" />
            </div>

            {/* Right Details */}
            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div>
                {/* Brand & Release */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-neutral-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                    {phone.brand}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500">
                    {phone.releaseDate}
                  </span>
                </div>

                {/* Device Title & Subtitle */}
                <h2 className="mt-2 text-lg sm:text-xl font-semibold text-neutral-950 tracking-[-0.02em]">
                  {phone.name}
                </h2>
                <p className="text-[13px] text-neutral-500 mt-1 line-clamp-1">
                  {phone.tagline}
                </p>

                {/* 2x2 Specs Grid */}
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 mt-4 text-[11px]">
                  <div>
                    <dt className="font-mono text-[9px] text-neutral-500 uppercase tracking-[0.12em]">SoC</dt>
                    <dd className="font-medium text-neutral-800 truncate mt-0.5">{phone.chipset}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] text-neutral-500 uppercase tracking-[0.12em]">Display</dt>
                    <dd className="font-medium text-neutral-800 truncate mt-0.5">{phone.displaySummary}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] text-neutral-500 uppercase tracking-[0.12em]">Camera</dt>
                    <dd className="font-medium text-neutral-800 truncate mt-0.5">{phone.cameraSummary}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] text-neutral-500 uppercase tracking-[0.12em]">Battery</dt>
                    <dd className="font-medium text-neutral-800 truncate mt-0.5 tabular-nums">{phone.batteryCapacity} mAh · {phone.chargingSpeedShort}</dd>
                  </div>
                </dl>
              </div>

              {/* Price & Actions Row */}
              <div className="flex items-center justify-between gap-3 pt-4 mt-4 border-t border-neutral-100">
                <div className="text-xl font-semibold text-neutral-950 tracking-[-0.02em] tabular-nums">
                  {formatPrice(phone.price)}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleCompare(phone)}
                    title={compareIds.includes(phone.id) ? 'Remove from comparison' : 'Add to comparison'}
                    aria-pressed={compareIds.includes(phone.id)}
                    aria-label={compareIds.includes(phone.id) ? `Remove ${phone.name} from comparison` : `Add ${phone.name} to comparison`}
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                      compareIds.includes(phone.id)
                        ? 'border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-600'
                        : 'border-neutral-200 hover:border-neutral-900 text-neutral-600 hover:text-neutral-950'
                    }`}
                  >
                    {compareIds.includes(phone.id) ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                  <Link
                    href={`/phones/${phone.id}`}
                    className="bg-neutral-950 hover:bg-emerald-700 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                  >
                    View full specs
                  </Link>
                </div>
              </div>

            </div>
          </article>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1.5 pt-4">
          <button
            type="button"
            onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
            disabled={safePage === 1}
            aria-label="Previous page"
            className="w-9 h-9 rounded-lg border border-neutral-200 bg-white flex items-center justify-center text-neutral-600 hover:border-neutral-900 hover:text-neutral-950 disabled:opacity-30 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              aria-current={safePage === page ? 'page' : undefined}
              className={`w-9 h-9 rounded-lg text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                safePage === page ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage === totalPages}
            aria-label="Next page"
            className="w-9 h-9 rounded-lg border border-neutral-200 bg-white flex items-center justify-center text-neutral-600 hover:border-neutral-900 hover:text-neutral-950 disabled:opacity-30 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

    </div>
  );
}
