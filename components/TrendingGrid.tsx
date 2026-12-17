'use client';

import React from 'react';
import { ArrowRight, ArrowLeftRight, Check } from 'lucide-react';
import { Phone } from '../types/phone';
import { PhoneVisual } from './PhoneVisual';

interface TrendingGridProps {
  phones: Phone[];
  onSelectPhone: (phone: Phone) => void;
  onViewAll: () => void;
  onToggleCompare: (phone: Phone) => void;
  compareIds: string[];
}

export function TrendingGrid({ phones, onSelectPhone, onViewAll, onToggleCompare, compareIds }: TrendingGridProps) {
  // Show 4 trending flagships
  const trendingList = phones.slice(1, 5);

  return (
    <section className="py-12 border-t border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
              Market Watch
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-900">
              Trending Architecture
            </h2>
          </div>
          <button
            onClick={onViewAll}
            className="group flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
          >
            <span>Complete Index</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* 4-Column Device Grid (Matching Screenshot 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingList.map((phone) => {
            const isQueued = compareIds.includes(phone.id);
            return (
            <div
              key={phone.id}
              className="bg-neutral-50/70 hover:bg-white rounded-2xl border border-neutral-200/80 p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
            >
              {/* Card Top: Tag & Release Date */}
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-3">
                  <span className="uppercase font-semibold tracking-wider text-neutral-600">
                    {phone.statusTag || phone.brand}
                  </span>
                  <span>{phone.releaseDate}</span>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-lg font-bold text-neutral-900 tracking-tight leading-snug group-hover:text-emerald-600 transition-colors">
                  {phone.name}
                </h3>
                <p className="text-xs text-neutral-500 line-clamp-2 mt-1 leading-relaxed">
                  {phone.tagline}
                </p>

                {/* Device Visual Thumbnail */}
                <div className="my-5 cursor-pointer" onClick={() => onSelectPhone(phone)}>
                  <PhoneVisual phone={phone} variant="card" />
                </div>
              </div>

              {/* Card Bottom: Architecture Specs & Action */}
              <div className="pt-3 border-t border-neutral-200/60">
                <div className="grid grid-cols-2 gap-2 text-[10px] mb-3">
                  <div>
                    <div className="font-mono text-neutral-400 uppercase">Silicon</div>
                    <div className="font-semibold text-neutral-800 truncate mt-0.5">
                      {phone.chipset.split(' ')[0]} ({phone.chipsetArch})
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-neutral-400 uppercase">Display</div>
                    <div className="font-semibold text-neutral-800 truncate mt-0.5">
                      {phone.displaySize} {phone.displayRefresh.includes('LTPO') ? 'LTPO' : '120Hz'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    onClick={() => onSelectPhone(phone)}
                    className="flex-1 bg-neutral-900 group-hover:bg-black text-white text-xs font-semibold py-2 rounded-xl text-center transition-colors shadow-sm"
                  >
                    View Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCompare(phone)}
                    title={isQueued ? 'Remove from comparison' : 'Add to comparison'}
                    aria-pressed={isQueued}
                    aria-label={isQueued ? `Remove ${phone.name} from comparison` : `Add ${phone.name} to comparison`}
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                      isQueued
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-neutral-950'
                        : 'bg-neutral-200/70 hover:bg-neutral-300 text-neutral-700'
                    }`}
                  >
                    {isQueued ? <Check className="w-3.5 h-3.5" /> : <ArrowLeftRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
