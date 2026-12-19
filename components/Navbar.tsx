'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, ArrowLeftRight, X, ChevronRight } from 'lucide-react';
import { PHONES } from '../data/phones';
import { Phone } from '../types/phone';
import { formatPrice } from '../lib/specs';
import { useAppNavigate } from './AppNavigation';

interface NavbarProps {
  activeTab: 'spotlight' | 'catalog' | 'arena' | 'edit' | 'detail' | 'info';
  onSelectTab: (tab: 'spotlight' | 'catalog' | 'arena' | 'edit') => void;
  compareCount?: number;
  onOpenCompare: () => void;
}

/**
 * Flattens every piece of technical data on a device into one lowercase
 * haystack, so the search really matches specs (chipset, display, camera,
 * battery, materials, network bands, ...) and not just four headline fields.
 */
function buildSearchIndex(phone: Phone): string {
  const technical = phone.technicalData.flatMap((category) => [
    category.title,
    ...category.items.flatMap((item) => [item.label, item.value, item.subtext ?? '']),
  ]);

  return [
    phone.name,
    phone.brand,
    phone.tagline,
    phone.releaseDate,
    phone.statusTag ?? '',
    phone.condition ?? '',
    phone.chipset,
    phone.chipsetArch,
    phone.chipsetDescription,
    phone.displaySummary,
    phone.displayType,
    phone.displaySize,
    phone.displayResolution,
    phone.displayRefresh,
    phone.displayBrightness,
    phone.cameraSummary,
    phone.cameraMainSensor,
    phone.cameraOpticalZoom,
    phone.batterySummary,
    phone.chargingSpeed,
    phone.chargingSpeedShort,
    phone.dimensions,
    phone.materials,
    phone.baseRam,
    phone.baseStorage,
    phone.software,
    phone.osUpdates,
    phone.specialFeature,
    formatPrice(phone.price),
    ...phone.finishes.map((finish) => finish.name),
    ...technical,
  ]
    .join(' ')
    .toLowerCase();
}

const SEARCH_INDEX = new Map(PHONES.map((phone) => [phone.id, buildSearchIndex(phone)]));

/** Every whitespace-separated term must appear somewhere in the device specs. */
function searchPhones(query: string): Phone[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  const matches = PHONES.filter((phone) => {
    const haystack = SEARCH_INDEX.get(phone.id) ?? '';
    return terms.every((term) => haystack.includes(term));
  });

  // Devices whose name matches go first, so "pixel" surfaces Pixel phones.
  const score = (phone: Phone) => {
    const name = phone.name.toLowerCase();
    const brand = phone.brand.toLowerCase();
    if (terms.every((term) => name.includes(term))) return 0;
    if (terms.every((term) => brand.includes(term))) return 1;
    return 2;
  };

  return matches.sort((a, b) => score(a) - score(b) || a.name.localeCompare(b.name));
}

export function Navbar({ activeTab, onSelectTab, compareCount = 0, onOpenCompare }: NavbarProps) {
  const { push } = useAppNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchToggleRef = useRef<HTMLButtonElement>(null);
  const desktopSearchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

  const searchResults = searchPhones(searchQuery);
  const showResults = isSearchOpen && searchQuery.trim().length > 0;

  const resetSearchUi = () => {
    setIsSearchOpen(false);
    setIsMobileSearchOpen(false);
    setSearchQuery('');
  };

  // Hotkey '/' to focus search.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/') return;

      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;
      if (isTyping) return;

      e.preventDefault();
      const isDesktop = window.matchMedia('(min-width: 640px)').matches;
      if (isDesktop) {
        searchInputRef.current?.focus();
      } else {
        setIsMobileSearchOpen(true);
        // Focus after the mobile panel has mounted.
        window.requestAnimationFrame(() => mobileSearchInputRef.current?.focus());
      }
      setIsSearchOpen(true);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Escape dismisses the active search UI; Tab is trapped inside the results
  // dropdown while it is open so keyboard focus cannot wander behind it.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isMobileSearchOpen) {
          e.preventDefault();
          setIsMobileSearchOpen(false);
          setIsSearchOpen(false);
          mobileSearchInputRef.current?.blur();
          mobileSearchToggleRef.current?.focus();
          return;
        }
        if (showResults) {
          e.preventDefault();
          setIsSearchOpen(false);
          searchInputRef.current?.focus();
          return;
        }
        if (document.activeElement === searchInputRef.current) {
          e.preventDefault();
          searchInputRef.current?.blur();
        }
        return;
      }

      if (e.key !== 'Tab' || !showResults) return;

      const roots = [desktopSearchRef.current, mobileSearchRef.current];
      const root = roots.find((el) => el && el.getClientRects().length > 0);
      if (!root) return;

      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>('input, a[href], button:not([disabled])')
      ).filter((el) => el.getClientRects().length > 0);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!root.contains(active) || active === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (!root.contains(active) || active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileSearchOpen, showResults]);

  // Dismiss the results panel when clicking anywhere outside of the search UI.
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (desktopSearchRef.current?.contains(target)) return;
      if (mobileSearchRef.current?.contains(target)) return;
      setIsSearchOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const resultsPanel = (panelId: string) => (
    <div
      id={panelId}
      role="region"
      aria-label="Matching devices"
      className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl shadow-neutral-950/[0.07] border border-neutral-200 overflow-hidden z-50 panel-enter"
    >
      <div className="px-3.5 py-2 border-b border-neutral-100 font-mono text-[10px] tracking-[0.14em] text-neutral-500 uppercase">
        {searchResults.length > 0
          ? `Matching specifications · ${searchResults.length}`
          : 'Matching specifications · 0'}
      </div>

      {searchResults.length === 0 ? (
        <div className="px-4 py-7 text-center">
          <p className="text-[13px] text-neutral-700">
            No devices match &ldquo;{searchQuery.trim()}&rdquo;.
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            Try a brand, a chipset, a camera sensor, or a display spec.
          </p>
        </div>
      ) : (
        <div className="max-h-80 overflow-y-auto divide-y divide-neutral-100">
          {searchResults.map((phone) => (
            <Link
              key={phone.id}
              href={`/phones/${phone.id}`}
              onClick={resetSearchUi}
              className="w-full text-left px-3.5 py-3 hover:bg-neutral-50 focus-visible:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900 flex items-center justify-between transition-colors group"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[13px] text-neutral-900 group-hover:text-emerald-700 transition-colors truncate">
                    {phone.name}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider bg-neutral-100 text-neutral-500 px-1.5 py-0.5 rounded shrink-0">
                    {phone.brand}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                  {phone.chipset} · {phone.cameraMegapixels} MP · {phone.batteryCapacity} mAh
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 pl-2">
                <span className="text-xs font-medium tabular-nums text-neutral-700">{formatPrice(phone.price)}</span>
                <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 group-hover:text-neutral-700 transition-transform" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchResults.length > 0) {
      e.preventDefault();
      const first = searchResults[0];
      resetSearchUi();
      push(`/phones/${first.id}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-paper/85 backdrop-blur-md border-b border-neutral-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

        {/* Brand Logo & Navigation */}
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => onSelectTab('spotlight')}
            className="flex items-baseline text-[19px] font-semibold tracking-[-0.04em] text-neutral-950 hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-sm"
          >
            <span>TechDB</span>
            <span className="text-emerald-600">.</span>
          </button>

          {/* Nav Links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-[13px] font-medium text-neutral-500">
            <button
              type="button"
              onClick={() => onSelectTab('spotlight')}
              className={`transition-colors hover:text-neutral-950 relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-4 rounded-sm ${
                activeTab === 'spotlight' ? 'text-neutral-950 after:absolute after:-bottom-[3px] after:left-0 after:right-0 after:h-px after:bg-neutral-950' : ''
              }`}
            >
              Spotlight
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('catalog')}
              className={`transition-colors hover:text-neutral-950 relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-4 rounded-sm ${
                activeTab === 'catalog' ? 'text-neutral-950 after:absolute after:-bottom-[3px] after:left-0 after:right-0 after:h-px after:bg-neutral-950' : ''
              }`}
            >
              Database
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('arena')}
              className={`transition-colors hover:text-neutral-950 relative py-1 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-4 rounded-sm ${
                activeTab === 'arena' ? 'text-neutral-950 after:absolute after:-bottom-[3px] after:left-0 after:right-0 after:h-px after:bg-neutral-950' : ''
              }`}
            >
              Compare
              {compareCount > 0 && (
                <span className="bg-neutral-950 text-white text-[10px] px-1.5 py-px rounded font-mono leading-4">
                  {compareCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('edit')}
              className={`transition-colors hover:text-neutral-950 relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-4 rounded-sm ${
                activeTab === 'edit' ? 'text-neutral-950 after:absolute after:-bottom-[3px] after:left-0 after:right-0 after:h-px after:bg-neutral-950' : ''
              }`}
            >
              The Edit
            </button>
          </nav>
        </div>

        {/* Global Search Bar (desktop) */}
        <div ref={desktopSearchRef} className="relative flex-1 max-w-md hidden sm:block">
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-3.5 h-3.5 text-neutral-400 pointer-events-none" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="search"
              role="searchbox"
              aria-label="Search devices, specs, or brands"
              aria-controls={showResults ? 'desktop-search-results' : undefined}
              placeholder="Search devices, specs, or brands…"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              onKeyDown={handleSearchKeyDown}
              className="w-full bg-white hover:border-neutral-300 text-[13px] text-neutral-900 pl-9 pr-10 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10 transition-colors placeholder:text-neutral-400 [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setIsSearchOpen(false);
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-2.5 text-neutral-400 hover:text-neutral-900 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            ) : (
              <span className="absolute right-2.5 font-mono text-[10px] text-neutral-400 border border-neutral-200 rounded px-1.5 py-0.5 bg-neutral-50">
                /
              </span>
            )}
          </div>

          {showResults && resultsPanel('desktop-search-results')}
        </div>

        {/* Right Action Icons & Compare Trigger */}
        <div className="flex items-center gap-2.5">
          {/* Mobile search toggle */}
          <button
            ref={mobileSearchToggleRef}
            type="button"
            onClick={() => {
              const next = !isMobileSearchOpen;
              setIsMobileSearchOpen(next);
              if (next) {
                window.requestAnimationFrame(() => mobileSearchInputRef.current?.focus());
              } else {
                setIsSearchOpen(false);
                mobileSearchInputRef.current?.blur();
              }
            }}
            aria-label={isMobileSearchOpen ? 'Close search' : 'Search devices'}
            aria-expanded={isMobileSearchOpen}
            aria-controls="mobile-search-panel"
            className="sm:hidden w-9 h-9 rounded-lg border border-neutral-200 bg-white text-neutral-600 hover:text-neutral-950 hover:border-neutral-900 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            {isMobileSearchOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Search className="w-4 h-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={onOpenCompare}
            className="flex items-center gap-2 bg-neutral-950 hover:bg-neutral-800 text-white text-[13px] font-medium px-3.5 py-2 rounded-lg transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">The Arena</span>
            {compareCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-emerald-600 text-white font-mono text-[9px] font-bold flex items-center justify-center">
                {compareCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Panel */}
      {isMobileSearchOpen && (
        <div
          id="mobile-search-panel"
          ref={mobileSearchRef}
          role="search"
          className="sm:hidden px-4 pb-3 panel-enter"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" aria-hidden="true" />
            <input
              ref={mobileSearchInputRef}
              type="search"
              aria-label="Search devices, specs, or brands"
              aria-controls={showResults ? 'mobile-search-results' : undefined}
              placeholder="Search devices, specs, or brands…"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              onKeyDown={handleSearchKeyDown}
              autoFocus
              className="w-full bg-white text-sm text-neutral-900 pl-9 pr-10 py-2.5 rounded-lg border border-neutral-200 focus:outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10 transition-colors placeholder:text-neutral-400 [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  mobileSearchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            {showResults && resultsPanel('mobile-search-results')}
          </div>
        </div>
      )}

      {/* Mobile Sub Navigation */}
      <div className="md:hidden flex items-center justify-between border-t border-neutral-200/70 py-2 px-3 bg-white/70 text-xs font-medium">
        <button
          type="button"
          onClick={() => onSelectTab('spotlight')}
          className={`py-1.5 px-3 rounded-lg transition-colors ${activeTab === 'spotlight' ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:text-neutral-950'}`}
        >
          Spotlight
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('catalog')}
          className={`py-1.5 px-3 rounded-lg transition-colors ${activeTab === 'catalog' ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:text-neutral-950'}`}
        >
          Catalog
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('arena')}
          className={`py-1.5 px-3 rounded-lg transition-colors ${activeTab === 'arena' ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:text-neutral-950'}`}
        >
          Arena
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('edit')}
          className={`py-1.5 px-3 rounded-lg transition-colors ${activeTab === 'edit' ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:text-neutral-950'}`}
        >
          The Edit
        </button>
      </div>
    </header>
  );
}
