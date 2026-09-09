'use client';

import React, { useState, useMemo } from 'react';
import { ArrowRight, SlidersHorizontal, ArrowUpRight, Check, LayoutGrid, List } from 'lucide-react';
import { Phone } from '../types/phone';
import { PhoneVisual } from './PhoneVisual';

interface CuratedEditProps {
  phones: Phone[];
  onSelectPhone: (phone: Phone) => void;
}

export function CuratedEdit({ phones, onSelectPhone }: CuratedEditProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>(['Apple', 'Samsung', 'Google', 'OnePlus']);
  const [selectedState, setSelectedState] = useState<string>('All');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');

  const toggleBrand = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      if (selectedBrands.length > 1) {
        setSelectedBrands(selectedBrands.filter(b => b !== brand));
      }
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const curatedPhones = useMemo(() => {
    return phones.filter(p => {
      if (!selectedBrands.includes(p.brand)) return false;
      if (selectedState !== 'All' && p.condition !== selectedState) return false;
      if (minPrice && p.price < Number(minPrice)) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      return true;
    });
  }, [phones, selectedBrands, selectedState, minPrice, maxPrice]);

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
          
          {/* Card 1: Minimalist Chargers */}
          <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm flex flex-col justify-between h-full group hover:border-black transition-colors cursor-pointer">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400">
                  NEW ARRIVALS
                </span>
                <h3 className="text-lg font-bold text-neutral-900 mt-1">
                  Minimalist Chargers
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-neutral-100 group-hover:bg-black group-hover:text-white transition-colors flex items-center justify-center text-neutral-700">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
            <p className="text-xs text-neutral-500 mt-4">
              GaN 100W ultra-compact power units crafted from machined aluminum.
            </p>
          </div>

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
              <a href="#" className="text-xs font-semibold text-neutral-300 hover:text-white underline underline-offset-4">
                Learn More
              </a>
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
              {['Apple', 'Samsung', 'Google', 'OnePlus'].map(brand => (
                <label key={brand} className="flex items-center gap-2.5 text-xs text-neutral-800 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="w-4 h-4 rounded border-neutral-300 text-black focus:ring-black accent-black cursor-pointer"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* CURATED STATE Filter */}
          <div className="space-y-3 pt-2">
            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              CURATED STATE
            </div>
            <div className="space-y-2">
              {['All', 'Pristine (New)', 'Archive - Flawless', 'Vintage - Excellent'].map(state => (
                <label key={state} className="flex items-center gap-2.5 text-xs text-neutral-800 cursor-pointer select-none">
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

        </div>

        {/* Right Gallery Grid */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-neutral-200/60">
            <span className="text-xs font-mono uppercase text-neutral-500 font-semibold">
              CURATING {curatedPhones.length} PIECES
            </span>

            <div className="flex items-center gap-4">
              <span className="text-xs text-neutral-700 font-medium">Curator&apos;s Choice</span>
            </div>
          </div>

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
                <div className="flex items-center justify-between pt-4 mt-3 border-t border-neutral-100">
                  <div className="text-sm font-black text-neutral-900 font-mono">
                    {phone.priceFormatted}
                  </div>
                  <button
                    onClick={() => onSelectPhone(phone)}
                    className="flex items-center gap-1 text-xs font-semibold text-neutral-900 hover:text-black group-hover:underline"
                  >
                    <span>Acquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
