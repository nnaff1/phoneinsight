'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowLeftRight, Cpu, Camera, Smartphone, Zap, Check, Share2, AlertCircle, X, Tag } from 'lucide-react';
import { Phone } from '../types/phone';
import { PhoneVisual } from './PhoneVisual';
import { formatPrice } from '../lib/specs';

interface DeviceDetailProps {
  phone: Phone;
  onBack: () => void;
  onCompare: (phone: Phone) => void;
  isQueued?: boolean;
}

type ShareStatus = 'idle' | 'shared' | 'copied' | 'error';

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

/** Canonical, shareable URL for a device. */
function buildShareUrl(phoneId: string): string {
  return `${window.location.origin}/phones/${phoneId}`;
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

  const handleViewPricing = () => {
    setIsPricingOpen(true);
    // Wait for the section to mount before scrolling to it.
    requestAnimationFrame(() => {
      pricingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleCopyPriceSheet = async () => {
    const summary = [
      `${phone.name} — ${formatPrice(phone.price)}`,
      `Configuration: ${storageLabel}, ${currentFinish.name}`,
      `Condition: ${phone.condition ?? 'Pristine (New)'}`,
      'Reference pricing in USD; street prices vary by region and configuration.',
      buildShareUrl(phone.id),
    ].join('\n');

    const copied = await copyText(summary);
    setPriceSheetStatus(copied ? 'copied' : 'error');
    if (priceSheetTimer.current) clearTimeout(priceSheetTimer.current);
    priceSheetTimer.current = setTimeout(() => setPriceSheetStatus('idle'), 2600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-14 page-enter">

      {/* Top Breadcrumb & Actions */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-neutral-500 hover:text-neutral-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Database</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline font-mono text-[11px] text-neutral-500">
            Released {phone.releaseDate}
          </span>
          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${phone.name}`}
            title={shareSucceeded ? 'Link ready to share' : 'Share this device'}
            className="w-9 h-9 rounded-lg border border-neutral-200 bg-white flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:border-neutral-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            {shareSucceeded ? (
              <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            ) : (
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Hero Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-7">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
            Device reference
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-neutral-950 leading-[1.05]">
              {phone.name}
            </h1>
            <p className="text-[15px] text-neutral-600 leading-7 max-w-lg">
              {phone.tagline}
            </p>
          </div>

          {/* Color Finishes Swatches */}
          <div className="space-y-2.5 pt-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
              Finish · <span className="text-neutral-950 font-semibold">{currentFinish.name}</span>
            </div>
            <div className="flex items-center gap-3">
              {phone.finishes.map((finish, idx) => (
                <button
                  key={finish.name}
                  type="button"
                  onClick={() => setSelectedFinishIndex(idx)}
                  aria-label={`Finish: ${finish.name}`}
                  aria-pressed={selectedFinishIndex === idx}
                  className={`w-7 h-7 rounded-full transition-all border flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 ${
                    selectedFinishIndex === idx
                      ? 'ring-2 ring-neutral-950 ring-offset-2 ring-offset-paper border-black/10'
                      : 'border-black/10 hover:scale-105'
                  }`}
                  style={{ backgroundColor: finish.hex }}
                  title={finish.name}
                >
                  {selectedFinishIndex === idx && (
                    <Check className={`w-3.5 h-3.5 ${finish.hex === '#e3e4e5' || finish.hex === '#f0ede6' ? 'text-black' : 'text-white'}`} aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleViewPricing}
              aria-expanded={isPricingOpen}
              aria-controls="device-pricing"
              className="inline-flex items-center gap-2 bg-neutral-950 hover:bg-neutral-800 text-white text-[13px] font-medium px-5 py-3 rounded-lg transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <Tag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isPricingOpen ? 'Hide reference pricing' : `Reference price · ${formatPrice(phone.price)}`}</span>
            </button>
            <button
              type="button"
              onClick={() => onCompare(phone)}
              aria-pressed={isQueued}
              className={`border text-[13px] font-medium px-5 py-3 rounded-lg transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                isQueued
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:border-emerald-400'
                  : 'border-neutral-200 bg-white hover:border-neutral-900 text-neutral-800'
              }`}
            >
              {isQueued ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isQueued ? 'In compare queue' : 'Compare specs'}</span>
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

      {/* Reference pricing — informational only; this site has no store or checkout */}
      {isPricingOpen && (
        <section
          id="device-pricing"
          ref={pricingRef}
          aria-labelledby="device-pricing-heading"
          className="scroll-mt-24 rounded-2xl border border-neutral-200 bg-white overflow-hidden panel-enter"
        >
          <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 sm:pt-8">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                Reference pricing
              </div>
              <h2 id="device-pricing-heading" className="text-xl font-semibold tracking-[-0.02em] text-neutral-950 mt-1">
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
              className="w-8 h-8 shrink-0 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:border-neutral-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-6 sm:px-8 py-6 sm:py-8">
            {/* Configuration */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-xl border border-neutral-200 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                    Selected configuration
                  </span>
                  <span className="bg-neutral-950 text-white text-[9px] font-mono tracking-wider font-semibold px-2 py-0.5 rounded">
                    {phone.statusTag || 'CURRENT'}
                  </span>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <span
                    className="w-10 h-10 rounded-full border border-black/10 shrink-0"
                    style={{ backgroundColor: currentFinish.hex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-neutral-950 truncate">{phone.name}</div>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      {storageLabel} storage · {currentFinish.name} finish
                    </div>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 text-[11px]">
                  <div className="rounded-lg bg-neutral-50 border border-neutral-200 p-3">
                    <dt className="font-mono uppercase tracking-[0.12em] text-neutral-500 text-[9px]">Condition</dt>
                    <dd className="font-medium text-neutral-900 mt-1">{phone.condition ?? 'Pristine (New)'}</dd>
                  </div>
                  <div className="rounded-lg bg-neutral-50 border border-neutral-200 p-3">
                    <dt className="font-mono uppercase tracking-[0.12em] text-neutral-500 text-[9px]">Release</dt>
                    <dd className="font-medium text-neutral-900 mt-1">{phone.releaseDate}</dd>
                  </div>
                  <div className="rounded-lg bg-neutral-50 border border-neutral-200 p-3">
                    <dt className="font-mono uppercase tracking-[0.12em] text-neutral-500 text-[9px]">Storage</dt>
                    <dd className="font-medium text-neutral-900 mt-1">{storageLabel}</dd>
                  </div>
                  <div className="rounded-lg bg-neutral-50 border border-neutral-200 p-3">
                    <dt className="font-mono uppercase tracking-[0.12em] text-neutral-500 text-[9px]">Software</dt>
                    <dd className="font-medium text-neutral-900 mt-1">{phone.software}</dd>
                  </div>
                </dl>
              </div>

              <p className="text-[11px] leading-relaxed text-neutral-500">
                Reference price for the base {storageLabel} configuration in {currentFinish.name}. Street prices vary by region, retailer, and storage tier.
              </p>
            </div>

            {/* Price summary */}
            <div className="lg:col-span-5 spec-chip-card text-white rounded-xl p-6 border border-neutral-800 flex flex-col justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                  Reference price
                </div>
                <div className="text-4xl font-semibold tracking-[-0.03em] mt-1 tabular-nums">
                  {formatPrice(phone.price)}
                </div>

                <dl className="mt-5 space-y-2.5 text-xs border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-400">Configuration</dt>
                    <dd className="font-mono text-neutral-100">{storageLabel} · {currentFinish.name}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-400">Condition</dt>
                    <dd className="font-mono text-neutral-100">{phone.condition ?? 'Pristine (New)'}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-2.5">
                    <dt className="font-medium text-white">Listed reference</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">{formatPrice(phone.price)}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onCompare(phone)}
                  aria-pressed={isQueued}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-neutral-950 text-xs font-medium px-4 py-2.5 hover:bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
                >
                  {isQueued ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{isQueued ? 'Queued for comparison' : 'Add to comparison'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyPriceSheet}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 text-white text-xs font-medium px-4 py-2.5 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
                >
                  {priceSheetStatus === 'copied' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  ) : priceSheetStatus === 'error' ? (
                    <AlertCircle className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
                  ) : (
                    <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {priceSheetStatus === 'copied'
                      ? 'Price summary copied'
                      : priceSheetStatus === 'error'
                        ? 'Could not copy price summary'
                        : 'Copy price summary'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <p className="px-6 sm:px-8 pb-6 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
            Reference prices in USD. Not a retail offer; street prices vary by region and configuration.
          </p>
        </section>
      )}

      {/* Core Architecture Section */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-neutral-950">
            Core architecture
          </h2>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
            {phone.chipset}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Main Silicon Dark Card (Left 6 Cols) */}
          <div className="lg:col-span-6 spec-chip-card text-white rounded-2xl p-8 flex flex-col justify-between min-h-[280px] border border-neutral-800">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-neutral-400 uppercase mb-4">
                <Cpu className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>Processing power</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-white mb-3">
                {phone.chipset}
              </h3>
              <p className="text-[13px] text-neutral-400 leading-relaxed max-w-md">
                {phone.chipsetDescription}
              </p>
            </div>

            {/* Architecture Node Badge */}
            <div className="pt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-xs font-mono bg-white/[0.06] text-neutral-200 px-3 py-1.5 rounded-md border border-white/10">
                {phone.chipsetArch} fabrication process
              </span>
              <span className="text-xs font-mono text-emerald-400">
                {phone.osUpdates}
              </span>
            </div>
          </div>

          {/* Right Cards (Right 6 Cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6">

            {/* Top 2 Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Display Card */}
              <div className="bg-white rounded-2xl p-6 border border-neutral-200 flex flex-col justify-between">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-neutral-500 uppercase mb-2">
                  <Smartphone className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
                  <span>Display</span>
                </div>
                <div>
                  <div className="text-3xl font-semibold text-neutral-950 tracking-[-0.03em] tabular-nums">
                    {phone.displaySize}
                  </div>
                  <div className="text-xs text-neutral-600 font-medium mt-1">
                    {phone.displayType}
                  </div>
                </div>
                <div className="text-[11px] font-mono text-neutral-500 mt-4 pt-3 border-t border-neutral-100">
                  {phone.displayBrightness}
                </div>
              </div>

              {/* Camera Card */}
              <div className="bg-white rounded-2xl p-6 border border-neutral-200 flex flex-col justify-between">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-neutral-500 uppercase mb-2">
                  <Camera className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
                  <span>Camera</span>
                </div>
                <div>
                  <div className="text-3xl font-semibold text-neutral-950 tracking-[-0.03em] tabular-nums">
                    {phone.cameraMegapixels} MP
                  </div>
                  <div className="text-xs text-neutral-600 font-medium mt-1">
                    {phone.cameraSummary.split('with')[0]}
                  </div>
                </div>
                <div className="text-[11px] font-mono text-neutral-500 mt-4 pt-3 border-t border-neutral-100">
                  {phone.cameraOpticalZoom}
                </div>
              </div>
            </div>

            {/* Endurance / Battery Card */}
            <div className="bg-white rounded-2xl p-6 border border-neutral-200 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-600" aria-hidden="true" />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-neutral-500 uppercase">
                  <Zap className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Endurance</span>
                </div>
                <span className="bg-neutral-50 text-neutral-700 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md border border-neutral-200">
                  {phone.chargingSpeedShort}
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 mt-4">
                <div className="text-3xl font-semibold text-neutral-950 tracking-[-0.03em] tabular-nums">
                  {phone.batteryCapacity}
                </div>
                <span className="text-sm font-medium text-neutral-500">mAh</span>
              </div>

              <div className="text-xs text-neutral-500 mt-2">
                {phone.chargingSpeed}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Technical Data Section */}
      <section className="space-y-6 pt-4 border-t border-neutral-200">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-neutral-950">
            Technical data
          </h2>
          <p className="text-[13px] text-neutral-500 mt-1">
            Full hardware specifications and platform capabilities.
          </p>
        </div>

        {/* Structured Spec Categories */}
        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {phone.technicalData.map((category) => (
            <div key={category.title} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">

              {/* Category Title */}
              <div className="md:col-span-3">
                <h3 className="font-mono text-[11px] font-semibold text-neutral-900 uppercase tracking-[0.14em]">
                  {category.title}
                </h3>
              </div>

              {/* Category Items */}
              <dl className="md:col-span-9 space-y-4">
                {category.items.map((item) => (
                  <div key={item.label} className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2 text-[13px]">
                    <dt className="sm:col-span-4 font-mono uppercase text-neutral-500 text-[10px] tracking-[0.12em] pt-0.5">
                      {item.label}
                    </dt>
                    <dd className="sm:col-span-8 text-neutral-800 leading-relaxed">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

            </div>
          ))}

          {/* Built-in Software & Features Row */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-3">
              <h3 className="font-mono text-[11px] font-semibold text-neutral-900 uppercase tracking-[0.14em]">
                Software &amp; platform
              </h3>
            </div>
            <dl className="md:col-span-9 space-y-4 text-[13px]">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2">
                <dt className="sm:col-span-4 font-mono uppercase text-neutral-500 text-[10px] tracking-[0.12em] pt-0.5">
                  Operating system
                </dt>
                <dd className="sm:col-span-8 text-neutral-800 leading-relaxed">
                  {phone.software} ({phone.osUpdates})
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2">
                <dt className="sm:col-span-4 font-mono uppercase text-neutral-500 text-[10px] tracking-[0.12em] pt-0.5">
                  Special capabilities
                </dt>
                <dd className="sm:col-span-8 text-neutral-800 leading-relaxed">
                  {phone.specialFeature}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Share feedback (replaces the blocking alert) */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {shareStatus !== 'idle' && (
          <div
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium shadow-lg border tray-enter ${
              shareStatus === 'error'
                ? 'bg-red-50 text-red-900 border-red-200'
                : 'bg-neutral-950 text-white border-neutral-800'
            }`}
          >
            {shareStatus === 'error' ? (
              <AlertCircle className="w-3.5 h-3.5 text-red-500" aria-hidden="true" />
            ) : (
              <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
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
