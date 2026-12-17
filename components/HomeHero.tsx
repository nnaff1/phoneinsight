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

  return (
    <section className="relative pt-6 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Hero Layout: Title & Specs on Left, Floating Perspective Device on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-5 space-y-6 z-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500">
              <span>Spotlight {featuredPhone.releaseYear}</span>
              <span className="text-neutral-300">{'///'}</span>
              <span className="text-neutral-800 font-semibold">{featuredPhone.materials.split(',')[0]}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.08]">
                {featuredPhone.name}
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md">
                {featuredPhone.tagline}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onExplore(featuredPhone)}
                className="inline-flex items-center gap-3 bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 group"
              >
                <span>Explore Specifications</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onCompare(featuredPhone, rival)}
                className="inline-flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs sm:text-sm font-medium px-5 py-3 rounded-full transition-colors border border-neutral-200"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>Vs. {rival.name}</span>
              </button>
            </div>

            {/* Micro Specs List */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-neutral-200/80">
              <div>
                <div className="text-[10px] font-mono text-neutral-400 uppercase">Architecture</div>
                <div className="text-xs font-bold text-neutral-900 mt-0.5">{featuredPhone.chipsetArch} Node</div>
                <div className="text-[11px] text-neutral-500 truncate">{featuredPhone.chipset.split(' ')[0]}</div>
              </div>
              <div>
                <div className="text-[10px] font-mono text-neutral-400 uppercase">Display</div>
                <div
                  className="text-xs font-bold text-neutral-900 mt-0.5"
                  title={featuredPhone.displayResolution}
                >
                  {formatDisplayHeadline(featuredPhone)}
                </div>
                <div className="text-[11px] text-neutral-500 truncate">{featuredPhone.displayRefresh}</div>
              </div>
              <div>
                <div className="text-[10px] font-mono text-neutral-400 uppercase">Optics</div>
                <div className="text-xs font-bold text-neutral-900 mt-0.5">{featuredPhone.cameraMegapixels}MP</div>
                <div className="text-[11px] text-neutral-500 truncate">{featuredPhone.cameraOpticalZoom}</div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Perspective Hardware Render with Floating Callout Badges */}
          <div className="lg:col-span-7 relative">
            <div className="relative">
              
              {/* Phone Visual Canvas */}
              <PhoneVisual phone={featuredPhone} variant="perspective" />

              {/* Floating Frosted Pill Badge 1: Processing */}
              <div className="absolute top-6 right-4 sm:right-8 glass-badge py-2.5 px-4 rounded-2xl flex items-center gap-3 z-20 transition-transform duration-300 hover:scale-105 cursor-default">
                <div className="w-8 h-8 rounded-xl bg-neutral-900 text-white flex items-center justify-center shadow-sm">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider">Processing</div>
                  <div className="text-xs font-bold text-neutral-900">{featuredPhone.chipset}</div>
                </div>
              </div>

              {/* Floating Frosted Pill Badge 2: Primary Sensor */}
              <div className="absolute bottom-6 left-4 sm:left-8 glass-badge py-2.5 px-4 rounded-2xl flex items-center gap-3 z-20 transition-transform duration-300 hover:scale-105 cursor-default">
                <div className="w-8 h-8 rounded-xl bg-neutral-900 text-white flex items-center justify-center shadow-sm">
                  <Camera className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider">Primary Sensor</div>
                  <div className="text-xs font-bold text-neutral-900">{featuredPhone.cameraMainSensor}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Compare Interactive Bar (Matching Screenshot 1) */}
        <div className="mt-14 max-w-4xl mx-auto">
          <div className="bg-white rounded-full p-2 border border-neutral-200 shadow-sm flex flex-col sm:flex-row items-center gap-2">
            
            {/* Device 1 Selector */}
            <div className="flex-1 w-full flex items-center gap-2 px-4 py-1.5">
              <Smartphone className="w-4 h-4 text-neutral-400 shrink-0" />
              <select
                value={phoneA.id}
                onChange={(e) => handleSelect('a', e.target.value)}
                aria-label="First device to compare"
                className="w-full bg-transparent text-xs sm:text-sm font-medium text-neutral-900 focus:outline-none cursor-pointer"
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
              className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-500 hover:text-black transition-colors shrink-0 active:scale-95"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
            </button>

            {/* Device 2 Selector */}
            <div className="flex-1 w-full flex items-center gap-2 px-4 py-1.5">
              <Smartphone className="w-4 h-4 text-neutral-400 shrink-0" />
              <select
                value={phoneB.id}
                onChange={(e) => handleSelect('b', e.target.value)}
                aria-label="Second device to compare"
                className="w-full bg-transparent text-xs sm:text-sm font-medium text-neutral-900 focus:outline-none cursor-pointer"
              >
                {optionsFor(phoneA).map(p => (
                  <option key={`b-${p.id}`} value={p.id}>{p.name} ({p.brand})</option>
                ))}
              </select>
            </div>

            {/* Run Analysis CTA Button */}
            <button
              onClick={handleRunAnalysis}
              className="w-full sm:w-auto bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold px-7 py-3 rounded-full transition-all shadow-sm shrink-0 active:scale-95"
            >
              Run Analysis
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
