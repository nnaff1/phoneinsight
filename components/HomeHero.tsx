'use client';

import React from 'react';
import { ArrowRight, ArrowLeftRight, Cpu, Camera, Smartphone } from 'lucide-react';
import { Phone } from '../types/phone';
import { PHONES } from '../data/phones';
import { PhoneVisual } from './PhoneVisual';
import { formatDisplayHeadline } from '../lib/specs';

interface HomeHeroProps {
  featuredPhone: Phone;
  phoneA: Phone;
  phoneB: Phone;
  onChangeCompare: (phoneA: Phone, phoneB: Phone) => void;
  onExplore: (phone: Phone) => void;
  onCompare: (phoneA: Phone, phoneB: Phone) => void;
}

export function HomeHero({
  featuredPhone,
  phoneA,
  phoneB,
  onChangeCompare,
  onExplore,
  onCompare,
}: HomeHeroProps) {
  // The comparison pair is owned by the page (and mirrored in the URL), so a
  // shared link restores exactly the devices that were selected here.
  const rival = phoneB.id === featuredPhone.id ? phoneA : phoneB;

  const handleRunAnalysis = () => onCompare(phoneA, phoneB);

  const handleSwap = () => onChangeCompare(phoneB, phoneA);

  const handleSelect = (slot: 'a' | 'b', id: string) => {
    const next = PHONES.find((phone) => phone.id === id);
    if (!next) return;

    if (slot === 'a') {
      if (next.id !== phoneB.id) onChangeCompare(next, phoneB);
    } else if (next.id !== phoneA.id) {
      onChangeCompare(phoneA, next);
    }
  };

  const optionsFor = (other: Phone) => PHONES.filter((phone) => phone.id !== other.id);

  const callouts = [
    { label: 'Processing', value: featuredPhone.chipset, Icon: Cpu },
    { label: 'Primary sensor', value: featuredPhone.cameraMainSensor, Icon: Camera },
  ];

  return (
    <section className="relative pt-8 sm:pt-10 pb-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Hero Layout: Title & Specs on Left, Device Render on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-5 space-y-7 z-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                Spotlight · {featuredPhone.releaseYear}
              </span>
              <span className="h-3 w-px bg-neutral-300" aria-hidden="true" />
              <span>{featuredPhone.materials.split(',')[0]}</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.04em] text-neutral-950 leading-[1.02]">
                {featuredPhone.name}
              </h1>
              <p className="text-[15px] text-neutral-600 leading-7 max-w-md">
                {featuredPhone.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onExplore(featuredPhone)}
                className="inline-flex items-center gap-2.5 bg-neutral-950 hover:bg-neutral-800 text-white text-[13px] font-medium px-5 py-3 rounded-lg transition-colors active:scale-[0.98] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                <span>Explore specifications</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onCompare(featuredPhone, rival)}
                className="inline-flex items-center gap-2 bg-white hover:border-neutral-400 text-neutral-800 text-[13px] font-medium px-4 py-3 rounded-lg border border-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
                <span>Compare with {rival.name}</span>
              </button>
            </div>

            {/* Micro Specs List */}
            <div className="grid grid-cols-3 border-t border-neutral-200 pt-5">
              <div className="pr-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">Architecture</div>
                <div className="text-[13px] font-semibold text-neutral-950 mt-1 tabular-nums">{featuredPhone.chipsetArch} node</div>
                <div className="text-xs text-neutral-500 truncate mt-0.5">{featuredPhone.chipset.split(' ')[0]}</div>
              </div>
              <div className="px-4 border-l border-neutral-200">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">Display</div>
                <div
                  className="text-[13px] font-semibold text-neutral-950 mt-1 tabular-nums"
                  title={featuredPhone.displayResolution}
                >
                  {formatDisplayHeadline(featuredPhone)}
                </div>
                <div className="text-xs text-neutral-500 truncate mt-0.5">{featuredPhone.displayRefresh}</div>
              </div>
              <div className="pl-4 border-l border-neutral-200">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">Optics</div>
                <div className="text-[13px] font-semibold text-neutral-950 mt-1 tabular-nums">{featuredPhone.cameraMegapixels} MP</div>
                <div className="text-xs text-neutral-500 truncate mt-0.5">{featuredPhone.cameraOpticalZoom}</div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Hardware Render with Callouts */}
          <div className="lg:col-span-7 relative">
            <div className="relative">

              <PhoneVisual phone={featuredPhone} variant="perspective" />

              {/* Callouts float over the frame on desktop, and sit below it on small screens. */}
              {callouts.map(({ label, value, Icon }, index) => (
                <div
                  key={label}
                  className={`hidden sm:flex absolute ${
                    index === 0 ? 'top-5 right-2 sm:top-7 sm:right-6' : 'bottom-5 left-2 sm:bottom-7 sm:left-6'
                  } glass-badge py-2.5 px-3.5 rounded-xl items-center gap-2.5 z-20`}
                >
                  <div className="w-7 h-7 rounded-lg bg-neutral-950 text-white flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">{label}</div>
                    <div className="text-[11px] font-semibold text-neutral-950 mt-0.5">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="sm:hidden mt-4 grid grid-cols-1 gap-2">
              {callouts.map(({ label, value, Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-white/80 px-3.5 py-2.5"
                >
                  <div className="w-7 h-7 shrink-0 rounded-lg bg-neutral-950 text-white flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">{label}</div>
                    <div className="text-[11px] font-semibold text-neutral-950 mt-0.5 truncate">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Compare Control */}
        <div className="mt-14 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-2 border border-neutral-200 shadow-[0_1px_2px_rgba(20,19,16,0.04)] flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2">

            {/* Device 1 Selector */}
            <div className="flex-1 w-full flex items-center gap-2.5 px-3.5 py-2">
              <Smartphone className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
              <select
                value={phoneA.id}
                onChange={(e) => handleSelect('a', e.target.value)}
                aria-label="First device to compare"
                className="w-full bg-transparent text-[13px] font-medium text-neutral-900 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 cursor-pointer"
              >
                {optionsFor(phoneB).map(p => (
                  <option key={`a-${p.id}`} value={p.id}>{p.name} ({p.brand})</option>
                ))}
              </select>
            </div>

            {/* Compare Swap Button */}
            <button
              type="button"
              onClick={handleSwap}
              title="Swap devices"
              aria-label="Swap devices"
              className="w-9 h-9 rounded-lg border border-neutral-200 bg-neutral-50 hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-950 transition-colors shrink-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {/* Device 2 Selector */}
            <div className="flex-1 w-full flex items-center gap-2.5 px-3.5 py-2">
              <Smartphone className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
              <select
                value={phoneB.id}
                onChange={(e) => handleSelect('b', e.target.value)}
                aria-label="Second device to compare"
                className="w-full bg-transparent text-[13px] font-medium text-neutral-900 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 cursor-pointer"
              >
                {optionsFor(phoneA).map(p => (
                  <option key={`b-${p.id}`} value={p.id}>{p.name} ({p.brand})</option>
                ))}
              </select>
            </div>

            {/* Run Analysis CTA */}
            <button
              type="button"
              onClick={handleRunAnalysis}
              className="w-full sm:w-auto bg-neutral-950 hover:bg-neutral-800 text-white text-[13px] font-medium px-5 py-2.5 rounded-lg transition-colors shrink-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              Compare
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
