'use client';

import React from 'react';
import { Phone } from '../types/phone';

interface PhoneVisualProps {
  phone: Phone;
  selectedColor?: string; // hex or name
  variant?: 'perspective' | 'flat' | 'card' | 'arena';
  className?: string;
}

export function PhoneVisual({ phone, selectedColor, variant = 'perspective', className = '' }: PhoneVisualProps) {
  const currentColor = selectedColor || phone.finishes[0]?.hex || '#1a1a1a';
  const isApple = phone.brand === 'Apple';
  const isPixel = phone.brand === 'Google';
  const isSamsung = phone.brand === 'Samsung';

  if (variant === 'card') {
    return (
      <div className={`relative w-full aspect-[4/3] bg-gradient-to-b from-neutral-100 to-neutral-200/60 rounded-xl overflow-hidden flex items-center justify-center p-4 group ${className}`}>
        {/* Device Representation with High-End Minimalist Frame */}
        <div 
          className="relative w-36 h-56 rounded-[2rem] p-1.5 shadow-2xl transition-all duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1"
          style={{
            background: currentColor,
            boxShadow: `0 20px 30px -10px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.4)`
          }}
        >
          {/* Inner Bezel */}
          <div className="w-full h-full bg-black rounded-[1.75rem] overflow-hidden relative border border-neutral-800 flex flex-col justify-between p-2">
            {/* Notch / Dynamic Island / Punch Hole */}
            <div className="flex justify-center w-full z-10">
              {isApple ? (
                <div className="w-10 h-3 bg-neutral-900 rounded-full mt-1 border border-neutral-800" />
              ) : (
                <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full mt-1.5 border border-neutral-700" />
              )}
            </div>

            {/* Screen Content Graphic */}
            <div className="space-y-1 px-1">
              <div className="text-[7px] font-mono tracking-wider text-neutral-400 uppercase">{phone.brand}</div>
              <div className="text-[9px] font-bold text-white tracking-tight leading-none truncate">{phone.name}</div>
              <div className="h-0.5 w-6 bg-emerald-500 rounded-full my-1"></div>
              <div className="text-[7px] text-neutral-400">{phone.chipset}</div>
            </div>

            {/* Bottom Bar indicator */}
            <div className="w-12 h-0.5 bg-neutral-700 rounded-full mx-auto mb-1"></div>
          </div>
        </div>

        {/* Brand Watermark / Subtle Glow */}
        <div className="absolute top-3 right-3 text-[10px] font-mono uppercase tracking-widest text-neutral-400 bg-white/70 px-2 py-0.5 rounded-full border border-neutral-200">
          {phone.brand}
        </div>
      </div>
    );
  }

  if (variant === 'arena') {
    return (
      <div className={`relative w-full aspect-[4/3] bg-gradient-to-b from-neutral-100 to-neutral-200/50 rounded-2xl flex items-center justify-center p-6 border border-neutral-200/80 shadow-inner ${className}`}>
        <div 
          className="relative w-40 h-64 rounded-[2.25rem] p-1.5 shadow-2xl transition-transform duration-500 hover:scale-105"
          style={{
            background: currentColor,
            boxShadow: `0 25px 40px -12px rgba(0,0,0,0.35), inset 0 1px 2px rgba(255,255,255,0.4)`
          }}
        >
          <div className="w-full h-full bg-neutral-950 rounded-[2rem] overflow-hidden relative border border-neutral-800 flex flex-col justify-between p-3.5">
            <div className="flex justify-center w-full">
              {isApple ? (
                <div className="w-12 h-3.5 bg-black rounded-full border border-neutral-800 flex items-center justify-end px-1.5">
                  <div className="w-1 h-1 rounded-full bg-blue-900/60"></div>
                </div>
              ) : (
                <div className="w-2.5 h-2.5 bg-black rounded-full border border-neutral-700" />
              )}
            </div>

            {/* Mini Specs HUD */}
            <div className="bg-neutral-900/80 backdrop-blur rounded-xl p-2 border border-neutral-800 space-y-1">
              <div className="text-[8px] uppercase tracking-wider text-emerald-400 font-mono font-semibold">{phone.chipsetArch} Node</div>
              <div className="text-[10px] font-semibold text-white truncate">{phone.chipset}</div>
              <div className="text-[8px] text-neutral-400 truncate">{phone.displayResolution}</div>
            </div>

            <div className="w-16 h-1 bg-neutral-700 rounded-full mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  // Large Hero / Perspective View
  return (
    <div className={`relative w-full aspect-[16/10] md:aspect-[16/9] bg-gradient-to-b from-neutral-100/90 via-neutral-100/50 to-neutral-200/70 rounded-2xl md:rounded-3xl border border-neutral-200/80 flex items-center justify-center overflow-hidden shadow-sm ${className}`}>
      {/* Background Ambient Grid & Glow */}
      <div className="absolute inset-0 subtle-grid opacity-60"></div>
      <div 
        className="absolute w-96 h-96 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: currentColor }}
      ></div>

      {/* Floating 3D Isometric / Angled Smartphone Hardware Render */}
      <div className="relative z-10 transition-all duration-700 transform hover:rotate-1 hover:scale-[1.02]">
        <div 
          className="relative w-56 md:w-72 h-80 md:h-[26rem] rounded-[2.8rem] p-2 shadow-2xl transition-all duration-500"
          style={{
            background: currentColor,
            boxShadow: `0 35px 60px -15px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.3) inset`
          }}
        >
          {/* Edge Antenna bands & Titanium Bezel texture */}
          <div className="w-full h-full bg-neutral-950 rounded-[2.4rem] overflow-hidden relative border border-neutral-800/80 flex flex-col justify-between p-4">
            
            {/* Screen Top Bezel & Camera Cutout */}
            <div className="flex items-center justify-between w-full px-2 pt-1">
              <span className="text-[9px] font-mono text-neutral-400 font-medium">9:41</span>
              {isApple ? (
                <div className="w-14 h-4 bg-black rounded-full border border-neutral-800 flex items-center justify-between px-2">
                  <div className="w-1 h-1 rounded-full bg-neutral-700"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-900/60"></div>
                </div>
              ) : (
                <div className="w-3 h-3 bg-black rounded-full border border-neutral-700" />
              )}
              <div className="flex items-center gap-1 text-[9px] font-mono text-neutral-400">
                <span>5G</span>
                <span>100%</span>
              </div>
            </div>

            {/* Realistic UI Dashboard Screen */}
            <div className="space-y-2 py-2">
              <div className="bg-neutral-900/70 border border-neutral-800/90 rounded-2xl p-3.5 backdrop-blur-md">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-mono text-emerald-400 font-semibold uppercase tracking-wider">Active System</span>
                  <span className="text-[9px] font-mono text-neutral-400">{phone.releaseDate}</span>
                </div>
                <h4 className="text-sm md:text-base font-bold text-white tracking-tight leading-tight">{phone.name}</h4>
                <p className="text-[10px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">{phone.tagline}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-neutral-900/60 border border-neutral-800/80 rounded-xl p-2.5">
                  <div className="text-[8px] font-mono text-neutral-400 uppercase">Architecture</div>
                  <div className="text-[11px] font-semibold text-neutral-100 truncate mt-0.5">{phone.chipsetArch} Node</div>
                  <div className="text-[9px] text-neutral-400 truncate">{phone.chipset}</div>
                </div>
                <div className="bg-neutral-900/60 border border-neutral-800/80 rounded-xl p-2.5">
                  <div className="text-[8px] font-mono text-neutral-400 uppercase">Optics</div>
                  <div className="text-[11px] font-semibold text-neutral-100 truncate mt-0.5">{phone.cameraMegapixels}MP Array</div>
                  <div className="text-[9px] text-neutral-400 truncate">{phone.cameraOpticalZoom}</div>
                </div>
              </div>
            </div>

            {/* Gesture Navigation Pill */}
            <div className="w-20 h-1 bg-neutral-600 rounded-full mx-auto mb-0.5"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
