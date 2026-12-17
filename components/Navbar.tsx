'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, ArrowLeftRight, X, ChevronRight } from 'lucide-react';
import { PHONES } from '../data/phones';
import { Phone } from '../types/phone';

interface NavbarProps {
  activeTab: 'spotlight' | 'catalog' | 'arena' | 'edit' | 'detail' | 'info';
  onSelectTab: (tab: 'spotlight' | 'catalog' | 'arena' | 'edit') => void;
  onSelectPhone: (phone: Phone) => void;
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
    phone.priceFormatted,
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

export function Navbar({ activeTab, onSelectTab, onSelectPhone, compareCount = 0, onOpenCompare }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const desktopSearchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

  const searchResults = searchPhones(searchQuery);
  const showResults = isSearchOpen && searchQuery.trim().length > 0;

  const handleSelectResult = (phone: Phone) => {
    onSelectPhone(phone);
    setIsSearchOpen(false);
    setIsMobileSearchOpen(false);
    setSearchQuery('');
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setIsMobileSearchOpen(false);
    searchInputRef.current?.blur();
    mobileSearchInputRef.current?.blur();
  };

  // Hotkey '/' to focus search, Escape to dismiss it.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSearch();
        return;
      }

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

  const resultsPanel = (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
      <div className="p-2 border-b border-neutral-100 text-[11px] font-mono text-neutral-400 px-3 uppercase tracking-wider">
        {searchResults.length > 0
          ? `Matching Specifications (${searchResults.length})`
          : 'Matching Specifications (0)'}
      </div>

      {searchResults.length === 0 ? (
        <div className="px-3 py-6 text-center">
          <p className="text-xs text-neutral-600">
            No devices match &ldquo;{searchQuery.trim()}&rdquo;.
          </p>
          <p className="text-[11px] text-neutral-400 mt-1">
            Try a brand, a chipset, a camera sensor, or a display spec.
          </p>
        </div>
      ) : (
        <div className="max-h-80 overflow-y-auto divide-y divide-neutral-100">
          {searchResults.map((phone) => (
            <button
              key={phone.id}
              onClick={() => handleSelectResult(phone)}
              className="w-full text-left p-3 hover:bg-neutral-50 flex items-center justify-between transition-colors group"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-neutral-900 group-hover:text-emerald-600 transition-colors truncate">
                    {phone.name}
                  </span>
                  <span className="text-[10px] font-mono bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded shrink-0">
                    {phone.brand}
                  </span>
                </div>
                <p className="text-xs text-neutral-500 line-clamp-1 mt-0.5">
                  {phone.chipset} • {phone.cameraMegapixels}MP • {phone.batteryCapacity}mAh
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 pl-2">
                <span className="text-xs font-semibold text-neutral-800">{phone.priceFormatted}</span>
                <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchResults.length > 0) {
      e.preventDefault();
      handleSelectResult(searchResults[0]);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

        {/* Brand Logo & Navigation */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => onSelectTab('spotlight')}
            className="flex items-center gap-1.5 text-xl font-bold tracking-tighter text-black hover:opacity-80 transition-opacity"
          >
            <span className="font-extrabold text-neutral-900">TechDB<span className="text-emerald-500">.</span></span>
          </button>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
            <button
              onClick={() => onSelectTab('spotlight')}
              className={`transition-colors hover:text-black relative py-1 ${
                activeTab === 'spotlight' ? 'text-black font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-black' : ''
              }`}
            >
              Spotlight
            </button>
            <button
              onClick={() => onSelectTab('catalog')}
              className={`transition-colors hover:text-black relative py-1 ${
                activeTab === 'catalog' ? 'text-black font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-black' : ''
              }`}
            >
              Database
            </button>
            <button
              onClick={() => onSelectTab('arena')}
              className={`transition-colors hover:text-black relative py-1 flex items-center gap-1.5 ${
                activeTab === 'arena' ? 'text-black font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-black' : ''
              }`}
            >
              Compare
              {compareCount > 0 && (
                <span className="bg-neutral-900 text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                  {compareCount}
                </span>
              )}
            </button>
            <button
              onClick={() => onSelectTab('edit')}
              className={`transition-colors hover:text-black relative py-1 ${
                activeTab === 'edit' ? 'text-black font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-black' : ''
              }`}
            >
              The Edit
            </button>
          </nav>
        </div>

        {/* Global Search Bar (desktop) */}
        <div ref={desktopSearchRef} className="relative flex-1 max-w-md hidden sm:block">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-neutral-400 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="search"
              role="searchbox"
              aria-label="Search devices, specs, or brands"
              placeholder="Search devices, specs, or brands... (Press '/')"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              onKeyDown={handleSearchKeyDown}
              className="w-full bg-neutral-100 hover:bg-neutral-150 focus:bg-white text-xs text-neutral-900 pl-10 pr-10 py-2 rounded-full border border-neutral-200 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery ? (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setIsSearchOpen(false);
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-3 text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="absolute right-3 font-mono text-[10px] text-neutral-400 border border-neutral-300 rounded px-1.5 py-0.5 bg-neutral-50">
                /
              </span>
            )}
          </div>

          {showResults && resultsPanel}
        </div>

        {/* Right Action Icons & Compare Trigger */}
        <div className="flex items-center gap-3">
          {/* Mobile search toggle */}
          <button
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
            className="sm:hidden w-9 h-9 rounded-full border border-neutral-200 bg-white text-neutral-700 hover:text-black hover:border-black flex items-center justify-center transition-colors"
          >
            {isMobileSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenCompare}
            className="flex items-center gap-2 bg-neutral-900 hover:bg-black text-white text-xs font-medium px-4 py-2 rounded-full transition-all shadow-sm active:scale-95"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">The Arena</span>
            {compareCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-emerald-500 text-neutral-950 font-mono text-[9px] font-bold flex items-center justify-center">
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
          className="sm:hidden px-4 pb-3 animate-in fade-in slide-in-from-top-2 duration-150"
        >
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
            <input
              ref={mobileSearchInputRef}
              type="search"
              aria-label="Search devices, specs, or brands"
              placeholder="Search devices, specs, or brands..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              onKeyDown={handleSearchKeyDown}
              autoFocus
              className="w-full bg-neutral-100 focus:bg-white text-sm text-neutral-900 pl-10 pr-10 py-2.5 rounded-full border border-neutral-200 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  mobileSearchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {showResults && resultsPanel}
          </div>
        </div>
      )}

      {/* Mobile Sub Navigation */}
      <div className="md:hidden flex items-center justify-around border-t border-neutral-200/60 py-2 px-3 bg-neutral-50 text-xs font-medium">
        <button
          onClick={() => onSelectTab('spotlight')}
          className={`py-1 px-2.5 rounded-full ${activeTab === 'spotlight' ? 'bg-black text-white' : 'text-neutral-600'}`}
        >
          Spotlight
        </button>
        <button
          onClick={() => onSelectTab('catalog')}
          className={`py-1 px-2.5 rounded-full ${activeTab === 'catalog' ? 'bg-black text-white' : 'text-neutral-600'}`}
        >
          Catalog
        </button>
        <button
          onClick={() => onSelectTab('arena')}
          className={`py-1 px-2.5 rounded-full ${activeTab === 'arena' ? 'bg-black text-white' : 'text-neutral-600'}`}
        >
          Arena
        </button>
        <button
          onClick={() => onSelectTab('edit')}
          className={`py-1 px-2.5 rounded-full ${activeTab === 'edit' ? 'bg-black text-white' : 'text-neutral-600'}`}
        >
          The Edit
        </button>
      </div>
    </header>
  );
}
