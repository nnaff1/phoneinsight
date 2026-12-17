'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowLeftRight, Cpu, Camera, Smartphone, Zap, Check, Share2, AlertCircle, X, Tag, CreditCard } from 'lucide-react';
import { Phone } from '../types/phone';
import { PhoneVisual } from './PhoneVisual';

interface DeviceDetailProps {
  phone: Phone;
  onBack: () => void;
  onCompare: (phone: Phone) => void;
  isQueued?: boolean;
}

type ShareStatus = 'idle' | 'shared' | 'copied' | 'error';

function formatUsd(value: number, fractionDigits = 0): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/** "256 GB UFS 4.0" -> "256 GB" */
function baseStorageLabel(storage: string): string {
  return storage.replace(/\s+(UFS|NVMe)\b.*$/i, '');
}

/** Copies text, falling back to a hidden textarea when the Clipboard API is unavailable. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Rejected on insecure origins or when permission is denied: try the legacy path.
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

/** Canonical, shareable URL for a device, regardless of the current query string. */
function buildShareUrl(phoneId: string): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('phone', phoneId);
  return url.toString();
}

export function DeviceDetail({ phone, onBack, onCompare, isQueued = false }: DeviceDetailProps) {
  const [selectedFinishIndex, setSelectedFinishIndex] = useState(0);
  const currentFinish = phone.finishes[selectedFinishIndex] || phone.finishes[0];

  const [shareStatus, setShareStatus] = useState<ShareStatus>('idle');
  const shareTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pricing is shown as a real section below the hero instead of a blocking alert.
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const pricingRef = useRef<HTMLElement | null>(null);
  const [priceSheetStatus, setPriceSheetStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const priceSheetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (shareTimer.current) clearTimeout(shareTimer.current);
      if (priceSheetTimer.current) clearTimeout(priceSheetTimer.current);
    };
  }, []);

  const showShareFeedback = useCallback((status: ShareStatus) => {
    setShareStatus(status);
    if (shareTimer.current) clearTimeout(shareTimer.current);
    shareTimer.current = setTimeout(() => setShareStatus('idle'), 2600);
  }, []);

  const handleShare = async () => {
    const url = buildShareUrl(phone.id);
    const shareData = {
      title: `${phone.name} · TechDB`,
      text: `${phone.name} — ${phone.tagline}`,
      url,
    };

    if (typeof navigator.share === 'function') {
      const canShare = typeof navigator.canShare !== 'function' || navigator.canShare(shareData);
      if (canShare) {
        try {
          await navigator.share(shareData);
          showShareFeedback('shared');
          return;
        } catch (error) {
          // The user dismissed the native sheet: that is not a failure.
          if (error instanceof DOMException && error.name === 'AbortError') return;
        }
      }
    }

    const copied = await copyText(url);
    showShareFeedback(copied ? 'copied' : 'error');
  };

  const shareSucceeded = shareStatus === 'shared' || shareStatus === 'copied';

  const storageLabel = baseStorageLabel(phone.baseStorage);
  const monthlyPayment = phone.price / 24;

  const handleViewPricing = () => {
    setIsPricingOpen(true);
    // Wait for the section to mount before scrolling to it.
    requestAnimationFrame(() => {
      pricingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleCopyPriceSheet = async () => {
    const summary = [
      `${phone.name} — ${phone.priceFormatted}`,
      `Configuration: ${storageLabel}, ${currentFinish.name}`,
      `Condition: ${phone.condition ?? 'Pristine (New)'}`,
      `Financing: 24 × ${formatUsd(monthlyPayment, 2)}/mo at 0% APR`,
      buildShareUrl(phone.id),
    ].join('\n');

    const copied = await copyText(summary);
    setPriceSheetStatus(copied ? 'copied' : 'error');
    if (priceSheetTimer.current) clearTimeout(priceSheetTimer.current);
    priceSheetTimer.current = setTimeout(() => setPriceSheetStatus('idle'), 2600);
  };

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
            type="button"
            onClick={handleShare}
            aria-label={`Share ${phone.name}`}
            title={shareSucceeded ? 'Link ready to share' : 'Share this device'}
            className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black hover:border-black transition-colors"
          >
            {shareSucceeded ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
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
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              type="button"
              onClick={handleViewPricing}
              aria-expanded={isPricingOpen}
              aria-controls="device-pricing"
              className="inline-flex items-center gap-2 bg-black hover:bg-neutral-800 text-white text-xs font-semibold px-6 py-3 rounded-full transition-all shadow-sm active:scale-95 tracking-wide uppercase font-mono"
            >
              <Tag className="w-3.5 h-3.5" />
              <span>VIEW PRICING ({phone.priceFormatted})</span>
            </button>
            <button
              type="button"
              onClick={() => onCompare(phone)}
              aria-pressed={isQueued}
              className={`border text-xs font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-2 uppercase font-mono ${
                isQueued
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 hover:border-emerald-600'
                  : 'border-neutral-300 hover:border-black text-neutral-800'
              }`}
            >
              {isQueued ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <ArrowLeftRight className="w-3.5 h-3.5" />
              )}
              <span>{isQueued ? 'IN COMPARE QUEUE' : 'COMPARE SPECS'}</span>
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

      {/* Pricing & Availability — a real in-page section instead of a blocking alert */}
      {isPricingOpen && (
        <section
          id="device-pricing"
          ref={pricingRef}
          aria-labelledby="device-pricing-heading"
          className="scroll-mt-24 rounded-3xl border border-neutral-200 bg-white shadow-sm overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 sm:pt-8">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-semibold">
                PRICING &amp; AVAILABILITY
              </div>
              <h2 id="device-pricing-heading" className="text-2xl font-black tracking-tight text-neutral-900 mt-1">
                {phone.name}
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                {storageLabel} · {currentFinish.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsPricingOpen(false)}
              aria-label="Close pricing"
              className="w-8 h-8 shrink-0 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black hover:border-black transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-6 sm:px-8 py-6 sm:py-8">
            {/* Configuration & availability */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-neutral-200 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                    SELECTED CONFIGURATION
                  </span>
                  <span className="bg-black text-white text-[9px] font-mono tracking-wider font-bold px-2 py-0.5 rounded uppercase">
                    {phone.statusTag || 'CURRENT'}
                  </span>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <span
                    className="w-10 h-10 rounded-full border border-neutral-300 shrink-0"
                    style={{ backgroundColor: currentFinish.hex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-neutral-900 truncate">{phone.name}</div>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      {storageLabel} storage · {currentFinish.name} finish
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-[11px]">
                  <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3">
                    <div className="font-mono uppercase tracking-wider text-neutral-400 text-[9px]">CONDITION</div>
                    <div className="font-semibold text-neutral-900 mt-1">{phone.condition ?? 'Pristine (New)'}</div>
                  </div>
                  <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3">
                    <div className="font-mono uppercase tracking-wider text-neutral-400 text-[9px]">RELEASE</div>
                    <div className="font-semibold text-neutral-900 mt-1">{phone.releaseDate}</div>
                  </div>
                  <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3">
                    <div className="font-mono uppercase tracking-wider text-neutral-400 text-[9px]">AVAILABILITY</div>
                    <div className="font-semibold text-emerald-700 mt-1 inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      In stock
                    </div>
                  </div>
                  <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3">
                    <div className="font-mono uppercase tracking-wider text-neutral-400 text-[9px]">WARRANTY</div>
                    <div className="font-semibold text-neutral-900 mt-1">1-year limited</div>
                  </div>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-neutral-500">
                Price covers the base {storageLabel} configuration in {currentFinish.name}. Higher storage tiers and trade-in credits are quoted at checkout.
              </p>
            </div>

            {/* Price breakdown */}
            <div className="lg:col-span-5 spec-chip-card text-white rounded-2xl p-6 border border-neutral-800 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                  TOTAL DUE TODAY
                </div>
                <div className="text-4xl font-black tracking-tight mt-1">
                  {phone.priceFormatted}
                </div>

                <dl className="mt-5 space-y-2.5 text-xs border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-400">Device ({storageLabel})</dt>
                    <dd className="font-mono text-neutral-100">{phone.priceFormatted}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-400">Shipping</dt>
                    <dd className="font-mono text-emerald-400">Free</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-400">Estimated tax</dt>
                    <dd className="font-mono text-neutral-300">At checkout</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-2.5">
                    <dt className="font-semibold text-white">Total</dt>
                    <dd className="font-mono font-semibold text-white">{phone.priceFormatted}</dd>
                  </div>
                </dl>

                <div className="mt-4 rounded-xl bg-white/5 border border-white/10 p-3 text-[11px] text-neutral-300 flex items-start gap-2">
                  <CreditCard className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>
                    or <span className="text-emerald-400 font-semibold">{formatUsd(monthlyPayment, 2)}/mo</span> for 24 months at 0% APR.
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onCompare(phone)}
                  aria-pressed={isQueued}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-neutral-950 text-xs font-semibold px-4 py-2.5 hover:bg-neutral-200 transition-colors"
                >
                  {isQueued ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                  )}
                  <span>{isQueued ? 'Queued for comparison' : 'Add to comparison'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyPriceSheet}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 text-white text-xs font-semibold px-4 py-2.5 hover:bg-white/10 transition-colors"
                >
                  {priceSheetStatus === 'copied' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : priceSheetStatus === 'error' ? (
                    <AlertCircle className="w-3.5 h-3.5 text-red-400" />
                  ) : (
                    <Tag className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {priceSheetStatus === 'copied'
                      ? 'Price sheet copied'
                      : priceSheetStatus === 'error'
                        ? 'Could not copy price sheet'
                        : 'Copy price sheet'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <p className="px-6 sm:px-8 pb-6 text-[10px] font-mono uppercase tracking-wider text-neutral-400">
            Prices in USD. Taxes and trade-in credits calculated at checkout.
          </p>
        </section>
      )}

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

      {/* Share feedback (replaces the blocking alert) */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {shareStatus !== 'idle' && (
          <div
            className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium shadow-lg border animate-in fade-in slide-in-from-bottom-2 duration-200 ${
              shareStatus === 'error'
                ? 'bg-red-50 text-red-900 border-red-200'
                : 'bg-neutral-950 text-white border-neutral-800'
            }`}
          >
            {shareStatus === 'error' ? (
              <AlertCircle className="w-3.5 h-3.5 text-red-500" />
            ) : (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            )}
            <span>
              {shareStatus === 'shared' && 'Device link shared'}
              {shareStatus === 'copied' && 'Device link copied to clipboard'}
              {shareStatus === 'error' && 'Could not copy the link — copy the address bar instead'}
            </span>
          </div>
        )}
      </div>

    </div>
  );
}
