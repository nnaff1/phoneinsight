'use client';

import React, { useState } from 'react';
import { Check, Trophy, ArrowLeftRight, X, ChevronDown } from 'lucide-react';
import { Phone } from '../types/phone';
import { PHONES } from '../data/phones';
import { PhoneVisual } from './PhoneVisual';

interface ComparisonArenaProps {
  initialPhoneA?: Phone;
  initialPhoneB?: Phone;
  onSelectPhone: (phone: Phone) => void;
}

export function ComparisonArena({ initialPhoneA, initialPhoneB, onSelectPhone }: ComparisonArenaProps) {
  const [deviceAId, setDeviceAId] = useState<string>(initialPhoneA?.id || 'iphone-15-pro-max');
  const [deviceBId, setDeviceBId] = useState<string>(initialPhoneB?.id || 'galaxy-s24-ultra');

  const phoneA = PHONES.find(p => p.id === deviceAId) || PHONES[0];
  const phoneB = PHONES.find(p => p.id === deviceBId) || PHONES[1];

  // Helper logic to determine superior metric (for green highlight)
  const isALighter = phoneA.weightGrams < phoneB.weightGrams;
  const isBLighter = phoneB.weightGrams < phoneA.weightGrams;

  const isAThinner = phoneA.dimensionDepthMm < phoneB.dimensionDepthMm;
  const isBThinner = phoneB.dimensionDepthMm < phoneA.dimensionDepthMm;

  const isABiggerBattery = phoneA.batteryCapacity > phoneB.batteryCapacity;
  const isBBiggerBattery = phoneB.batteryCapacity > phoneA.batteryCapacity;

  const isAHigherMegapixels = phoneA.cameraMegapixels > phoneB.cameraMegapixels;
  const isBHigherMegapixels = phoneB.cameraMegapixels > phoneA.cameraMegapixels;

  const isAMoreRam = phoneA.ramGbs > phoneB.ramGbs;
  const isBMoreRam = phoneB.ramGbs > phoneA.ramGbs;

  return (
    <div className="w-full pb-20 animate-in fade-in duration-300">
      
      {/* Dark Header Banner (Matching Screenshot 3) */}
      <div className="bg-gradient-to-b from-black via-neutral-950 to-black text-white pt-16 pb-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 subtle-grid-dark opacity-30 pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-2">
          <h1 className="text-4xl sm:text-6xl font-black tracking-wider text-white">
            THE ARENA
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 tracking-wide font-medium">
            Head-to-head comparison of technical superiority.
          </p>
        </div>
      </div>

      {/* Main Comparison Sheet */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-10 relative z-20">
        
        {/* Device Cards & Middle VS Badge */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-12">
          
          {/* Middle VS Badge */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-neutral-900 border-2 border-white shadow-xl items-center justify-center text-white font-black text-xs">
            VS
          </div>

          {/* Left Device Card (Phone A) */}
          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-lg relative flex flex-col items-center text-center">
            
            {/* Device Selector Header */}
            <div className="w-full flex items-center justify-between mb-4">
              <div className="relative flex-1 pr-2">
                <select
                  value={deviceAId}
                  onChange={(e) => setDeviceAId(e.target.value)}
                  className="w-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-xs font-semibold text-neutral-900 rounded-full px-4 py-2 focus:outline-none appearance-none cursor-pointer pr-8 truncate"
                >
                  {PHONES.map(p => (
                    <option key={`arena-a-${p.id}`} value={p.id}>{p.name} ({p.brand})</option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <button
                onClick={() => {
                  const nextPhone = PHONES.find(p => p.id !== deviceAId && p.id !== deviceBId) || PHONES[2];
                  setDeviceAId(nextPhone.id);
                }}
                title="Swap device"
                className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-500 hover:text-black transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Visual Render */}
            <div className="w-full max-w-[260px] mx-auto my-2">
              <PhoneVisual phone={phoneA} variant="arena" />
            </div>

            {/* Name & Pricing */}
            <div className="mt-4 space-y-1">
              <h2 className="text-xl font-black text-neutral-900 tracking-tight">
                {phoneA.name}
              </h2>
              <div className="text-xs font-mono text-neutral-500">
                Starting at {phoneA.priceFormatted}
              </div>
            </div>

            <button
              onClick={() => onSelectPhone(phoneA)}
              className="mt-4 w-full max-w-[180px] bg-black hover:bg-neutral-800 text-white text-xs font-semibold py-2.5 rounded-full transition-all shadow-sm active:scale-95"
            >
              Explore Full Specs
            </button>
          </div>

          {/* Right Device Card (Phone B) */}
          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-lg relative flex flex-col items-center text-center">
            
            {/* Device Selector Header */}
            <div className="w-full flex items-center justify-between mb-4">
              <div className="relative flex-1 pr-2">
                <select
                  value={deviceBId}
                  onChange={(e) => setDeviceBId(e.target.value)}
                  className="w-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-xs font-semibold text-neutral-900 rounded-full px-4 py-2 focus:outline-none appearance-none cursor-pointer pr-8 truncate"
                >
                  {PHONES.map(p => (
                    <option key={`arena-b-${p.id}`} value={p.id}>{p.name} ({p.brand})</option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <button
                onClick={() => {
                  const nextPhone = PHONES.find(p => p.id !== deviceBId && p.id !== deviceAId) || PHONES[0];
                  setDeviceBId(nextPhone.id);
                }}
                title="Swap device"
                className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-500 hover:text-black transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Visual Render */}
            <div className="w-full max-w-[260px] mx-auto my-2">
              <PhoneVisual phone={phoneB} variant="arena" />
            </div>

            {/* Name & Pricing */}
            <div className="mt-4 space-y-1">
              <h2 className="text-xl font-black text-neutral-900 tracking-tight">
                {phoneB.name}
              </h2>
              <div className="text-xs font-mono text-neutral-500">
                Starting at {phoneB.priceFormatted}
              </div>
            </div>

            <button
              onClick={() => onSelectPhone(phoneB)}
              className="mt-4 w-full max-w-[180px] bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 text-xs font-semibold py-2.5 rounded-full transition-all"
            >
              Explore Full Specs
            </button>
          </div>

        </div>

        {/* Head-to-Head Specification Comparison Rows (Screenshot 3 Style) */}
        <div className="space-y-8">
          
          {/* CATEGORY: DESIGN & BUILD */}
          <div className="space-y-3">
            <div className="flex justify-center">
              <span className="bg-black text-white text-[11px] font-mono tracking-widest font-bold uppercase px-6 py-1.5 rounded-full shadow-sm">
                DESIGN & BUILD
              </span>
            </div>

            {/* Row: Dimensions */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
                <span className={`inline-block px-3 py-1 rounded-full ${isAThinner ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200' : ''}`}>
                  {phoneA.dimensions}
                  {isAThinner && <Trophy className="w-3 h-3 inline ml-1.5 text-emerald-600" />}
                </span>
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                DIMENSIONS
              </div>
              <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
                <span className={`inline-block px-3 py-1 rounded-full ${isBThinner ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200' : ''}`}>
                  {isBThinner && <Trophy className="w-3 h-3 inline mr-1.5 text-emerald-600" />}
                  {phoneB.dimensions}
                </span>
              </div>
            </div>

            {/* Row: Weight */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
                <span className={`inline-block px-3 py-1 rounded-full ${isALighter ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200' : ''}`}>
                  {phoneA.weightGrams} g
                  {isALighter && <Trophy className="w-3 h-3 inline ml-1.5 text-emerald-600" />}
                </span>
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                WEIGHT
              </div>
              <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
                <span className={`inline-block px-3 py-1 rounded-full ${isBLighter ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200' : ''}`}>
                  {isBLighter && <Trophy className="w-3 h-3 inline mr-1.5 text-emerald-600" />}
                  {phoneB.weightGrams} g
                </span>
              </div>
            </div>

            {/* Row: Materials */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right text-neutral-700 px-2">
                {phoneA.materials}
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                CHASSIS & GLASS
              </div>
              <div className="md:col-span-5 text-center md:text-left text-neutral-700 px-2">
                {phoneB.materials}
              </div>
            </div>
          </div>

          {/* CATEGORY: DISPLAY */}
          <div className="space-y-3 pt-4">
            <div className="flex justify-center">
              <span className="bg-black text-white text-[11px] font-mono tracking-widest font-bold uppercase px-6 py-1.5 rounded-full shadow-sm">
                DISPLAY
              </span>
            </div>

            {/* Row: Type */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
                <span className="inline-block px-3 py-1 bg-emerald-50/50 text-emerald-900 rounded-full">
                  {phoneA.displayType}
                </span>
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                PANEL TYPE
              </div>
              <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
                <span className="inline-block px-3 py-1 bg-emerald-50/50 text-emerald-900 rounded-full">
                  {phoneB.displayType}
                </span>
              </div>
            </div>

            {/* Row: Resolution */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
                <span className="inline-block px-3 py-1">
                  {phoneA.displayResolution}
                </span>
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                RESOLUTION
              </div>
              <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
                <span className="inline-block px-3 py-1">
                  {phoneB.displayResolution}
                </span>
              </div>
            </div>

            {/* Row: Peak Brightness */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
                {phoneA.displayBrightness}
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                PEAK BRIGHTNESS
              </div>
              <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
                {phoneB.displayBrightness}
              </div>
            </div>
          </div>

          {/* CATEGORY: PERFORMANCE */}
          <div className="space-y-3 pt-4">
            <div className="flex justify-center">
              <span className="bg-black text-white text-[11px] font-mono tracking-widest font-bold uppercase px-6 py-1.5 rounded-full shadow-sm">
                PERFORMANCE
              </span>
            </div>

            {/* Row: Chipset */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
                <span className="inline-block px-3 py-1 bg-neutral-100 rounded-full font-mono">
                  {phoneA.chipset} ({phoneA.chipsetArch})
                </span>
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                CHIPSET
              </div>
              <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
                <span className="inline-block px-3 py-1 bg-neutral-100 rounded-full font-mono">
                  {phoneB.chipset} ({phoneB.chipsetArch})
                </span>
              </div>
            </div>

            {/* Row: Base RAM */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
                <span className={`inline-block px-3 py-1 rounded-full ${isAMoreRam ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200' : ''}`}>
                  {phoneA.baseRam}
                  {isAMoreRam && <Trophy className="w-3 h-3 inline ml-1.5 text-emerald-600" />}
                </span>
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                BASE RAM
              </div>
              <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
                <span className={`inline-block px-3 py-1 rounded-full ${isBMoreRam ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200' : ''}`}>
                  {isBMoreRam && <Trophy className="w-3 h-3 inline mr-1.5 text-emerald-600" />}
                  {phoneB.baseRam}
                </span>
              </div>
            </div>
          </div>

          {/* CATEGORY: BATTERY & CHARGING */}
          <div className="space-y-3 pt-4">
            <div className="flex justify-center">
              <span className="bg-black text-white text-[11px] font-mono tracking-widest font-bold uppercase px-6 py-1.5 rounded-full shadow-sm">
                ENDURANCE & CHARGE
              </span>
            </div>

            {/* Row: Battery Capacity */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
                <span className={`inline-block px-3 py-1 rounded-full ${isABiggerBattery ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200' : ''}`}>
                  {phoneA.batteryCapacity} mAh
                  {isABiggerBattery && <Trophy className="w-3 h-3 inline ml-1.5 text-emerald-600" />}
                </span>
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                BATTERY
              </div>
              <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
                <span className={`inline-block px-3 py-1 rounded-full ${isBBiggerBattery ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200' : ''}`}>
                  {isBBiggerBattery && <Trophy className="w-3 h-3 inline mr-1.5 text-emerald-600" />}
                  {phoneB.batteryCapacity} mAh
                </span>
              </div>
            </div>

            {/* Row: Charging Speed */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center text-xs py-3 border-b border-neutral-200/80 gap-2">
              <div className="md:col-span-5 text-center md:text-right font-medium text-neutral-900">
                {phoneA.chargingSpeed}
              </div>
              <div className="md:col-span-2 text-center font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                CHARGING
              </div>
              <div className="md:col-span-5 text-center md:text-left font-medium text-neutral-900">
                {phoneB.chargingSpeed}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
