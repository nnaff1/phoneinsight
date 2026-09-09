'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowLeftRight, Cpu, Camera, Smartphone, Zap, Shield, Check, Share2 } from 'lucide-react';
import { Phone } from '../types/phone';
import { PhoneVisual } from './PhoneVisual';

interface DeviceDetailProps {
  phone: Phone;
  onBack: () => void;
  onCompare: (phone: Phone) => void;
}

export function DeviceDetail({ phone, onBack, onCompare }: DeviceDetailProps) {
  const [selectedFinishIndex, setSelectedFinishIndex] = useState(0);
  const currentFinish = phone.finishes[selectedFinishIndex] || phone.finishes[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 animate-in fade-in duration-300">
      
      {/* Top Breadcrumb & Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Database</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono text-neutral-400 uppercase">
            Release Date: {phone.releaseDate}
          </span>
          <button
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard!');
              }
            }}
            className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black hover:border-black transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Hero Overview (Matching Screenshot 2) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-semibold">
            IN-DEPTH REVIEW
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-neutral-950">
              {phone.name}
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-lg">
              {phone.tagline}
            </p>
          </div>

          {/* Color Finishes Swatches */}
          <div className="space-y-2 pt-2">
            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
              FINISHES: <span className="text-neutral-900 font-semibold">{currentFinish.name}</span>
            </div>
            <div className="flex items-center gap-3">
              {phone.finishes.map((finish, idx) => (
                <button
                  key={finish.name}
                  onClick={() => setSelectedFinishIndex(idx)}
                  className={`w-7 h-7 rounded-full transition-transform border flex items-center justify-center ${
                    selectedFinishIndex === idx 
                      ? 'scale-110 ring-2 ring-neutral-950 ring-offset-2 border-neutral-400' 
                      : 'hover:scale-105 border-neutral-300'
                  }`}
                  style={{ backgroundColor: finish.hex }}
                  title={finish.name}
                >
                  {selectedFinishIndex === idx && (
                    <Check className={`w-3.5 h-3.5 ${finish.hex === '#e3e4e5' || finish.hex === '#f0ede6' ? 'text-black' : 'text-white'}`} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-4 pt-4">
            <button
              onClick={() => alert(`Official Retail Price: ${phone.priceFormatted} (${phone.baseStorage} Storage)`)}
              className="bg-black hover:bg-neutral-800 text-white text-xs font-semibold px-6 py-3 rounded-full transition-all shadow-sm active:scale-95 tracking-wide uppercase font-mono"
            >
              VIEW PRICING ({phone.priceFormatted})
            </button>
            <button
              onClick={() => onCompare(phone)}
              className="border border-neutral-300 hover:border-black text-neutral-800 text-xs font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-2 uppercase font-mono"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>COMPARE SPECS</span>
            </button>
          </div>
        </div>

        {/* Right Phone Visual Render with Active Finish Color */}
        <div className="lg:col-span-7">
          <PhoneVisual 
            phone={phone} 
            selectedColor={currentFinish.hex} 
            variant="perspective" 
          />
        </div>
      </div>

      {/* Core Architecture Section (Matching Screenshot 2 Dark Cards) */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
          Core Architecture
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Silicon Dark Card (Left 6 Cols) */}
          <div className="lg:col-span-6 spec-chip-card text-white rounded-3xl p-8 flex flex-col justify-between min-h-[280px] shadow-xl border border-neutral-800">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-neutral-400 uppercase mb-4">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>PROCESSING POWER</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-3">
                {phone.chipset}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-md">
                {phone.chipsetDescription}
              </p>
            </div>

            {/* Architecture Node Badge */}
            <div className="pt-6 flex items-center gap-4">
              <span className="text-xs font-mono bg-white/10 text-neutral-200 px-3 py-1.5 rounded-full border border-white/10">
                {phone.chipsetArch} Fabrication Process
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Active Neural Coprocessor
              </span>
            </div>
          </div>

          {/* Right Cards (Right 6 Cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Top 2 Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Display Card */}
              <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-neutral-400 uppercase mb-2">
                  <Smartphone className="w-3.5 h-3.5 text-neutral-500" />
                  <span>DISPLAY</span>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-neutral-900 tracking-tight">
                    {phone.displaySize}
                  </div>
                  <div className="text-xs text-neutral-600 font-medium mt-1">
                    {phone.displayType}
                  </div>
                </div>
                <div className="text-[11px] font-mono text-neutral-400 mt-4 pt-3 border-t border-neutral-100">
                  {phone.displayBrightness}
                </div>
              </div>

              {/* Camera Card */}
              <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-neutral-400 uppercase mb-2">
                  <Camera className="w-3.5 h-3.5 text-neutral-500" />
                  <span>CAMERA</span>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-neutral-900 tracking-tight">
                    {phone.cameraMegapixels}MP
                  </div>
                  <div className="text-xs text-neutral-600 font-medium mt-1">
                    {phone.cameraSummary.split('with')[0]}
                  </div>
                </div>
                <div className="text-[11px] font-mono text-neutral-400 mt-4 pt-3 border-t border-neutral-100">
                  {phone.cameraOpticalZoom}
                </div>
              </div>
            </div>

            {/* Bottom Endurance / Battery Card (Matching Screenshot 2 with green bar) */}
            <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500 rounded-l-3xl"></div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-neutral-400 uppercase">
                  <Zap className="w-3.5 h-3.5 text-emerald-600" />
                  <span>ENDURANCE</span>
                </div>
                <span className="bg-neutral-100 text-neutral-800 text-[11px] font-mono font-semibold px-3 py-1 rounded-full border border-neutral-200">
                  {phone.chargingSpeedShort}
                </span>
              </div>

              <div className="flex items-baseline gap-2 mt-4">
                <div className="text-3xl font-extrabold text-neutral-900 tracking-tight">
                  {phone.batteryCapacity}
                </div>
                <span className="text-sm font-semibold text-neutral-500">mAh</span>
              </div>

              <div className="text-xs text-neutral-500 mt-2">
                {phone.chargingSpeed}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Technical Data Section (Matching Screenshot 2 Table Layout) */}
      <section className="space-y-6 pt-4 border-t border-neutral-200/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              Technical Data
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              Comprehensive hardware specifications and technical capabilities.
            </p>
          </div>
        </div>

        {/* Structured Spec Categories */}
        <div className="divide-y divide-neutral-200/80 border-t border-b border-neutral-200/80">
          {phone.technicalData.map((category) => (
            <div key={category.title} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              
              {/* Category Title */}
              <div className="md:col-span-3">
                <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">
                  {category.title}
                </h3>
              </div>

              {/* Category Items */}
              <div className="md:col-span-9 space-y-4">
                {category.items.map((item) => (
                  <div key={item.label} className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
                    <div className="sm:col-span-4 font-mono uppercase text-neutral-400 text-[11px] font-medium">
                      {item.label}
                    </div>
                    <div className="sm:col-span-8 font-medium text-neutral-900 leading-relaxed">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}

          {/* Built-in Software & Features Row */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">
                Software & Platform
              </h3>
            </div>
            <div className="md:col-span-9 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                <div className="sm:col-span-4 font-mono uppercase text-neutral-400 text-[11px] font-medium">
                  OPERATING SYSTEM
                </div>
                <div className="sm:col-span-8 font-medium text-neutral-900">
                  {phone.software} ({phone.osUpdates})
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                <div className="sm:col-span-4 font-mono uppercase text-neutral-400 text-[11px] font-medium">
                  SPECIAL CAPABILITIES
                </div>
                <div className="sm:col-span-8 font-medium text-neutral-900">
                  {phone.specialFeature}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
