'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeftRight, Check } from 'lucide-react';
import { Phone } from '../types/phone';
import { PhoneVisual } from './PhoneVisual';
import { parseRefreshHz } from '../lib/specs';

interface TrendingGridProps {
  phones: Phone[];
  excludeId?: string;
  onViewAll: () => void;
  onToggleCompare: (phone: Phone) => void;
  compareIds: string[];
}

export function TrendingGrid({ phones, excludeId, onViewAll, onToggleCompare, compareIds }: TrendingGridProps) {
  // Show 4 trending flagships, never repeating the device currently in the Spotlight hero.
  const trendingList = phones.filter((phone) => phone.id !== excludeId).slice(0, 4);

  return (
    <section className="py-14 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-2">
              Market watch
            </div>
            <h2 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] text-neutral-950">
              Trending architecture
            </h2>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="group flex items-center gap-1.5 text-[13px] font-medium text-neutral-600 hover:text-neutral-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
          >
            <span>Complete index</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>

        {/* 4-Column Device Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trendingList.map((phone) => {
            const isQueued = compareIds.includes(phone.id);
            const refreshHz = parseRefreshHz(phone.displayRefresh);
            const displayLabel = refreshHz
              ? `${phone.displaySize} ${refreshHz}Hz`
              : `${phone.displaySize} ${phone.displayRefresh}`;
            return (
              <article
                key={phone.id}
                className="bg-white rounded-2xl border border-neutral-200 p-5 flex flex-col justify-between transition-colors duration-200 hover:border-neutral-400 group"
              >
                {/* Card Top: Tag & Release Date */}
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-neutral-500 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.12em] text-neutral-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                      {phone.statusTag || phone.brand}
                    </span>
                    <span>{phone.releaseDate}</span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-[17px] font-semibold text-neutral-950 tracking-[-0.01em] leading-snug group-hover:text-emerald-700 transition-colors">
                    {phone.name}
                  </h3>
                  <p className="text-xs text-neutral-500 line-clamp-2 mt-1.5 leading-relaxed">
                    {phone.tagline}
                  </p>

                  {/* Device Visual Thumbnail */}
                  <div className="my-4">
                    <PhoneVisual phone={phone} variant="card" />
                  </div>
                </div>

                {/* Card Bottom: Architecture Specs & Action */}
                <div className="pt-3.5 border-t border-neutral-100">
                  <div className="grid grid-cols-2 gap-3 text-[10px] mb-3.5">
                    <div className="min-w-0">
                      <div className="font-mono text-neutral-500 uppercase tracking-[0.12em]">Silicon</div>
                      <div className="font-medium text-[11px] text-neutral-800 truncate mt-0.5">
                        {phone.chipset} ({phone.chipsetArch})
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-neutral-500 uppercase tracking-[0.12em]">Display</div>
                      <div className="font-medium text-[11px] text-neutral-800 truncate mt-0.5 tabular-nums">
                        {displayLabel}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/phones/${phone.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-900 hover:text-emerald-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
                    >
                      <span>View specs</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onToggleCompare(phone)}
                      title={isQueued ? 'Remove from comparison' : 'Add to comparison'}
                      aria-pressed={isQueued}
                      aria-label={isQueued ? `Remove ${phone.name} from comparison` : `Add ${phone.name} to comparison`}
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                        isQueued
                          ? 'border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-600'
                          : 'border-neutral-200 hover:border-neutral-900 text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      {isQueued ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
