'use client';

import React, { useState, useMemo } from 'react';
import { ArrowLeftRight, ChevronDown, X, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { Phone } from '../types/phone';
import { PhoneVisual } from './PhoneVisual';

interface CatalogViewProps {
  phones: Phone[];
  onSelectPhone: (phone: Phone) => void;
  onToggleCompare: (phone: Phone) => void;
  compareIds: string[];
}

export function CatalogView({ phones, onSelectPhone, onToggleCompare, compareIds }: CatalogViewProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('All');
  const [selectedRam, setSelectedRam] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'latest' | 'price-asc' | 'price-desc'>('latest');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 4;

  const brands = ['All', 'Samsung', 'Apple', 'Google', 'OnePlus', 'Xiaomi', 'Aura'];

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

  const totalPages = Math.ceil(filteredPhones.length / itemsPerPage) || 1;
  const paginatedPhones = filteredPhones.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const clearAllFilters = () => {
    setSelectedBrand('All');
    setSelectedPriceRange('All');
    setSelectedRam('All');
    setCurrentPage(1);
  };

  const hasActiveFilters = selectedBrand !== 'All' || selectedPriceRange !== 'All' || selectedRam !== 'All';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in duration-300">
      
      {/* Title & Subtitle */}
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-950">
          Smartphone Catalog
        </h1>
        <p className="text-sm text-neutral-500 max-w-2xl">
          Curated specifications and detailed technical breakdowns of the latest premium mobile devices.
        </p>
      </div>

      {/* Filter Bar (Matching Screenshot 4) */}
      <div className="pt-2 border-b border-neutral-200/80 pb-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          {/* Left Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* Brand Dropdown */}
            <div className="relative">
              <select
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-white hover:bg-neutral-50 border border-neutral-200 text-xs font-semibold text-neutral-800 rounded-full pl-4 pr-8 py-2 focus:outline-none appearance-none cursor-pointer"
              >
                <option value="All">Brand: All</option>
                {brands.filter(b => b !== 'All').map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Price Range Dropdown */}
            <div className="relative">
              <select
                value={selectedPriceRange}
                onChange={(e) => {
                  setSelectedPriceRange(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-white hover:bg-neutral-50 border border-neutral-200 text-xs font-semibold text-neutral-800 rounded-full pl-4 pr-8 py-2 focus:outline-none appearance-none cursor-pointer"
              >
                <option value="All">Price Range: All</option>
                <option value="under800">Under $800</option>
                <option value="800to1100">$800 - $1,100</option>
                <option value="over1100">$1,100+</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* RAM Dropdown */}
            <div className="relative">
              <select
                value={selectedRam}
                onChange={(e) => {
                  setSelectedRam(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-white hover:bg-neutral-50 border border-neutral-200 text-xs font-semibold text-neutral-800 rounded-full pl-4 pr-8 py-2 focus:outline-none appearance-none cursor-pointer"
              >
                <option value="All">RAM / Storage: All</option>
                <option value="8gb">8 GB RAM</option>
                <option value="12gb+">12 GB+ RAM</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Active Filter Pill */}
            {selectedBrand !== 'All' && (
              <div className="inline-flex items-center gap-1.5 bg-black text-white text-xs font-medium px-3.5 py-1.5 rounded-full">
                <span>Brand: {selectedBrand}</span>
                <button onClick={() => setSelectedBrand('All')} className="hover:opacity-75">
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-xs text-neutral-500 hover:text-black underline font-medium ml-1"
              >
                Clear all
              </button>
            )}

          </div>

          {/* Right Results Count & Sort Dropdown */}
          <div className="flex items-center gap-4 text-xs">
            <span className="text-neutral-500 font-mono">
              {filteredPhones.length} results
            </span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'latest' | 'price-asc' | 'price-desc')}
                className="bg-white hover:bg-neutral-50 border border-neutral-200 text-xs font-semibold text-neutral-800 rounded-full pl-4 pr-8 py-2 focus:outline-none appearance-none cursor-pointer"
              >
                <option value="latest">Latest Releases</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

        </div>
      </div>

      {/* Product Cards Grid (Matching Screenshot 4 Two-Column Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {paginatedPhones.map((phone) => (
          <div
            key={phone.id}
            className="bg-white border border-neutral-200/90 rounded-3xl p-6 flex flex-col sm:flex-row gap-6 shadow-sm hover:shadow-md transition-shadow relative"
          >
            {/* Left Thumbnail (Square) */}
            <div className="w-full sm:w-48 sm:h-48 shrink-0">
              <PhoneVisual phone={phone} variant="card" className="h-full aspect-square" />
            </div>

            {/* Right Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                {/* Brand Tag Pill */}
                <div className="flex items-center justify-between mb-1.5">
                  <span className="bg-black text-white text-[9px] font-mono tracking-wider font-bold px-2 py-0.5 rounded uppercase">
                    {phone.brand}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400">
                    {phone.releaseDate}
                  </span>
                </div>

                {/* Device Title & Subtitle */}
                <h3 className="text-xl font-black text-neutral-900 tracking-tight">
                  {phone.name}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5 line-clamp-1">
                  {phone.tagline}
                </p>

                {/* 2x2 Specs Grid */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 text-[11px]">
                  <div>
                    <div className="font-mono text-[9px] text-neutral-400 uppercase">SOC</div>
                    <div className="font-semibold text-neutral-800 truncate">{phone.chipset}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] text-neutral-400 uppercase">DISPLAY</div>
                    <div className="font-semibold text-neutral-800 truncate">{phone.displaySummary}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] text-neutral-400 uppercase">CAMERA</div>
                    <div className="font-semibold text-neutral-800 truncate">{phone.cameraSummary}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] text-neutral-400 uppercase">BATTERY</div>
                    <div className="font-semibold text-neutral-800 truncate">{phone.batteryCapacity}mAh / {phone.chargingSpeedShort}</div>
                  </div>
                </div>
              </div>

              {/* Price & Actions Row */}
              <div className="flex items-center justify-between gap-3 pt-5 mt-4 border-t border-neutral-100">
                <div className="text-2xl font-black text-neutral-950 tracking-tight">
                  {phone.priceFormatted}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleCompare(phone)}
                    title={compareIds.includes(phone.id) ? 'Remove from comparison' : 'Add to comparison'}
                    aria-pressed={compareIds.includes(phone.id)}
                    aria-label={compareIds.includes(phone.id) ? `Remove ${phone.name} from comparison` : `Add ${phone.name} to comparison`}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                      compareIds.includes(phone.id)
                        ? 'border-emerald-500 bg-emerald-500 text-neutral-950 hover:bg-emerald-400'
                        : 'border-neutral-200 hover:border-black text-neutral-700 hover:text-black'
                    }`}
                  >
                    {compareIds.includes(phone.id) ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <ArrowLeftRight className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => onSelectPhone(phone)}
                    className="bg-black hover:bg-neutral-800 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm active:scale-95 whitespace-nowrap"
                  >
                    View Full Specs
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Pagination (Screenshot 4 Style) */}
      <div className="flex items-center justify-center gap-2 pt-8">
        <button
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black disabled:opacity-30 disabled:pointer-events-none"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-9 h-9 rounded-full text-xs font-semibold transition-colors ${
              currentPage === page ? 'bg-black text-white' : 'text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black disabled:opacity-30 disabled:pointer-events-none"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
