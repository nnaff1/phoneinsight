'use client';

import React from 'react';
import { Phone } from '../types/phone';

interface PhoneVisualProps {
  phone: Phone;
  selectedColor?: string; // hex or name
  variant?: 'perspective' | 'flat' | 'card' | 'arena';
  className?: string;
}

/** Brushed-metal chassis: a light-to-dark sweep based on the finish colour. */
function frameStyle(color: string): React.CSSProperties {
  return {
    backgroundColor: color,
    backgroundImage: `linear-gradient(145deg, color-mix(in srgb, ${color} 72%, white) 0%, ${color} 46%, color-mix(in srgb, ${color} 74%, black) 100%)`,
  };
}

function edgeStyle(color: string): React.CSSProperties {
  return { backgroundColor: `color-mix(in srgb, ${color} 76%, black)` };
}

/** Screen glass tinted with the finish colour so each device feels distinct. */
function screenStyle(color: string): React.CSSProperties {
  return {
    backgroundColor: '#08080a',
    backgroundImage: `radial-gradient(130% 75% at 18% 0%, color-mix(in srgb, ${color} 36%, #1b1b1d) 0%, #0b0b0d 55%, #060607 100%)`,
  };
}

function SideButtons({ color }: { color: string }) {
  return (
    <>
      <span
        className="absolute -right-[2px] top-[23%] h-[13%] w-[3px] rounded-r-[2px]"
        style={edgeStyle(color)}
        aria-hidden="true"
      />
      <span
        className="absolute -left-[2px] top-[19%] h-[6%] w-[3px] rounded-l-[2px]"
        style={edgeStyle(color)}
        aria-hidden="true"
      />
      <span
        className="absolute -left-[2px] top-[27%] h-[9%] w-[3px] rounded-l-[2px]"
        style={edgeStyle(color)}
        aria-hidden="true"
      />
    </>
  );
}

function BatteryGlyph() {
  return (
    <span className="inline-flex items-center gap-[2px]" aria-hidden="true">
      <span className="flex h-[7px] w-[13px] items-center rounded-[2px] border border-white/40 p-[1px]">
        <span className="h-full w-[70%] rounded-[1px] bg-white/80" />
      </span>
      <span className="h-[3px] w-[1.5px] rounded-r-[1px] bg-white/40" />
    </span>
  );
}

function StatusBar({ isApple }: { isApple: boolean }) {
  return (
    <div className="flex w-full items-center justify-between">
      <span className="w-8 text-[8px] font-medium tabular-nums text-white/70 sm:text-[9px]">9:41</span>
      {isApple ? (
        <span className="flex h-[11px] w-11 items-center justify-end rounded-full border border-white/[0.06] bg-black px-1 sm:h-[13px] sm:w-14 sm:px-1.5">
          <span className="h-[3px] w-[3px] rounded-full bg-[#15294a]" />
        </span>
      ) : (
        <span className="h-[7px] w-[7px] rounded-full border border-white/10 bg-black sm:h-[9px] sm:w-[9px]" />
      )}
      <span className="flex w-8 items-center justify-end gap-0.5 text-[7px] font-medium text-white/60 sm:text-[8px]">
        <span>5G</span>
        <BatteryGlyph />
      </span>
    </div>
  );
}

function FinishDot({ color }: { color: string }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 shrink-0 rounded-full ring-1 ring-white/25"
      style={{ backgroundColor: color }}
      aria-hidden="true"
    />
  );
}

export function PhoneVisual({ phone, selectedColor, variant = 'perspective', className = '' }: PhoneVisualProps) {
  const color = selectedColor || phone.finishes[0]?.hex || '#1a1a1a';
  const isApple = phone.brand === 'Apple';

  if (variant === 'card') {
    return (
      <div
        className={`relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-neutral-200/70 bg-[radial-gradient(120%_100%_at_50%_0%,#ffffff_0%,#f4f2ec_58%,#e8e5dc_100%)] group ${className}`}
      >
        {/* Contact shadow on the studio floor */}
        <span
          className="absolute bottom-[0.6rem] h-2.5 w-24 rounded-[50%] bg-neutral-950/25 blur-[6px]"
          aria-hidden="true"
        />

        {/* Device */}
        <div
          className="relative z-10 h-[11rem] aspect-[10/21] rounded-[1.45rem] p-[3.5px] shadow-[0_18px_28px_-14px_rgba(20,19,16,0.45)] ring-1 ring-black/10 transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
          style={frameStyle(color)}
        >
          <SideButtons color={color} />
          <div
            className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.2rem] border border-white/10 px-2 pb-2.5 pt-3"
            style={screenStyle(color)}
          >
            <div className="flex justify-center">
              {isApple ? (
                <span className="h-[7px] w-8 rounded-full bg-black ring-1 ring-white/[0.06]" />
              ) : (
                <span className="h-[5px] w-[5px] rounded-full bg-black ring-1 ring-white/10" />
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-1">
                <FinishDot color={color} />
                <span className="truncate font-mono text-[6.5px] uppercase tracking-[0.14em] text-white/55">
                  {phone.brand}
                </span>
              </div>
              <div className="truncate text-[9px] font-semibold leading-tight tracking-[-0.01em] text-white">
                {phone.name}
              </div>
              <div className="h-px w-5 bg-white/25" aria-hidden="true" />
              <div className="truncate text-[6.5px] leading-tight text-white/55">{phone.chipset}</div>
            </div>

            <span className="mx-auto block h-[2px] w-8 rounded-full bg-white/25" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'arena') {
    return (
      <div
        className={`relative flex h-[17rem] w-full items-center justify-center overflow-hidden rounded-xl border border-neutral-200/80 bg-[radial-gradient(120%_100%_at_50%_0%,#ffffff_0%,#f4f2ec_58%,#e8e5dc_100%)] sm:h-[18.5rem] ${className}`}
      >
        <span className="subtle-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <span
          className="pointer-events-none absolute h-56 w-56 rounded-full opacity-[0.14] blur-3xl"
          style={{ background: color }}
          aria-hidden="true"
        />
        <span
          className="absolute bottom-[1.4rem] h-3 w-24 rounded-[50%] bg-neutral-950/25 blur-[7px]"
          aria-hidden="true"
        />

        <div
          className="relative z-10 h-[13.5rem] aspect-[10/21] rounded-[1.75rem] p-[4px] shadow-[0_28px_40px_-18px_rgba(20,19,16,0.48)] ring-1 ring-black/10 transition-transform duration-500 ease-out sm:h-[14.75rem] sm:rounded-[1.95rem] sm:p-[5px] hover:-translate-y-1"
          style={frameStyle(color)}
        >
          <SideButtons color={color} />
          <div
            className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.45rem] border border-white/10 px-3 pb-3 pt-3 sm:rounded-[1.6rem] sm:px-3.5"
            style={screenStyle(color)}
          >
            <StatusBar isApple={isApple} />

            <div className="space-y-2">
              <div className="flex items-center gap-1.5">
                <FinishDot color={color} />
                <span className="truncate font-mono text-[7px] uppercase tracking-[0.14em] text-white/55">
                  {phone.chipsetArch} node
                </span>
              </div>
              <div className="truncate text-[11px] font-semibold leading-tight tracking-[-0.01em] text-white sm:text-xs">
                {phone.chipset}
              </div>
              <div className="h-px w-full bg-white/10" aria-hidden="true" />
              <dl className="space-y-1.5 text-[8px] leading-tight sm:text-[9px]">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="shrink-0 font-mono uppercase tracking-[0.12em] text-white/40">Display</dt>
                  <dd className="truncate text-white/85">{phone.displayResolution}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="shrink-0 font-mono uppercase tracking-[0.12em] text-white/40">Battery</dt>
                  <dd className="truncate tabular-nums text-white/85">{phone.batteryCapacity} mAh</dd>
                </div>
              </dl>
            </div>

            <span className="mx-auto block h-[3px] w-12 rounded-full bg-white/25 sm:w-14" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  // Large Hero / Perspective View
  return (
    <div
      className={`relative flex h-[21.5rem] w-full items-center justify-center overflow-hidden rounded-2xl border border-neutral-200/80 bg-[radial-gradient(120%_90%_at_50%_0%,#ffffff_0%,#f4f2ec_55%,#e7e4db_100%)] sm:h-[25rem] md:h-[27.5rem] ${className}`}
    >
      <span className="subtle-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <span
        className="pointer-events-none absolute h-80 w-80 rounded-full opacity-[0.14] blur-3xl"
        style={{ background: color }}
        aria-hidden="true"
      />
      <span
        className="absolute bottom-[2.1rem] h-4 w-32 rounded-[50%] bg-neutral-950/25 blur-[9px] sm:bottom-[2.4rem] sm:w-40"
        aria-hidden="true"
      />

      {/* Device */}
      <div
        className="relative z-10 h-[17.5rem] aspect-[10/21] rounded-[2rem] p-[5px] shadow-[0_38px_54px_-22px_rgba(20,19,16,0.52)] ring-1 ring-black/10 transition-transform duration-500 ease-out sm:h-[21rem] sm:rounded-[2.3rem] sm:p-[6px] md:h-[23.25rem] hover:-translate-y-1"
        style={frameStyle(color)}
      >
        <SideButtons color={color} />
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.7rem] border border-white/10 px-3.5 pb-3.5 pt-3 sm:rounded-[1.95rem] sm:px-4 sm:pb-4"
          style={screenStyle(color)}
        >
          <StatusBar isApple={isApple} />

          <div className="space-y-2.5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <FinishDot color={color} />
                <span className="truncate font-mono text-[7.5px] uppercase tracking-[0.16em] text-white/55 sm:text-[8px]">
                  {phone.brand} · {phone.releaseYear}
                </span>
              </div>
              <h4 className="text-[13px] font-semibold leading-snug tracking-[-0.015em] text-white sm:text-[15px]">
                {phone.name}
              </h4>
              <p className="line-clamp-2 text-[8.5px] leading-relaxed text-white/55 sm:text-[9.5px]">
                {phone.tagline}
              </p>
            </div>

            <div className="h-px w-full bg-white/10" aria-hidden="true" />

            <dl className="space-y-1.5 text-[8.5px] leading-tight sm:text-[9.5px]">
              <div className="flex items-baseline justify-between gap-2">
                <dt className="shrink-0 font-mono text-[6.5px] uppercase tracking-[0.14em] text-white/40 sm:text-[7.5px]">
                  Silicon
                </dt>
                <dd className="truncate font-medium text-white/90">{phone.chipset}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="shrink-0 font-mono text-[6.5px] uppercase tracking-[0.14em] text-white/40 sm:text-[7.5px]">
                  Display
                </dt>
                <dd className="truncate font-medium text-white/90 tabular-nums">
                  {(phone.displaySize || '').concat(' · ', phone.displayRefresh)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="shrink-0 font-mono text-[6.5px] uppercase tracking-[0.14em] text-white/40 sm:text-[7.5px]">
                  Optics
                </dt>
                <dd className="truncate font-medium text-white/90 tabular-nums">
                  {phone.cameraMegapixels} MP main
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="shrink-0 font-mono text-[6.5px] uppercase tracking-[0.14em] text-white/40 sm:text-[7.5px]">
                  Battery
                </dt>
                <dd className="truncate font-medium text-white/90 tabular-nums">
                  {phone.batteryCapacity} mAh
                </dd>
              </div>
            </dl>
          </div>

          <span className="mx-auto block h-[3px] w-16 rounded-full bg-white/25 sm:w-20" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
