'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, SlidersHorizontal, ArrowLeftRight, Bell, Sparkles, X, ChevronRight } from 'lucide-react';
import { PHONES } from '../data/phones';
import { Phone } from '../types/phone';

interface NavbarProps {
  activeTab: 'spotlight' | 'catalog' | 'arena' | 'edit' | 'detail';
  onSelectTab: (tab: 'spotlight' | 'catalog' | 'arena' | 'edit') => void;
  onSelectPhone: (phone: Phone) => void;
  compareCount?: number;
  onOpenCompare: () => void;
}

export function Navbar({ activeTab, onSelectTab, onSelectPhone, compareCount = 0, onOpenCompare }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter search results
  const searchResults = searchQuery.trim()
    ? PHONES.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.chipset.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.specialFeature.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  // Hotkey '/' to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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

        {/* Global Search Bar */}
        <div className="relative flex-1 max-w-md hidden sm:block">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-neutral-400 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search devices, specs, or brands... (Press '/')"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              className="w-full bg-neutral-100 hover:bg-neutral-150 focus:bg-white text-xs text-neutral-900 pl-10 pr-10 py-2 rounded-full border border-neutral-200 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
            />
            {searchQuery ? (
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setIsSearchOpen(false);
                }}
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

          {/* Search Dropdown Modal */}
          {isSearchOpen && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="p-2 border-b border-neutral-100 text-[11px] font-mono text-neutral-400 px-3 uppercase tracking-wider">
                Matching Specifications ({searchResults.length})
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-neutral-100">
                {searchResults.map((phone) => (
                  <button
                    key={phone.id}
                    onClick={() => {
                      onSelectPhone(phone);
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="w-full text-left p-3 hover:bg-neutral-50 flex items-center justify-between transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-neutral-900 group-hover:text-emerald-600 transition-colors">
                          {phone.name}
                        </span>
                        <span className="text-[10px] font-mono bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded">
                          {phone.brand}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 line-clamp-1 mt-0.5">
                        {phone.chipset} • {phone.cameraMegapixels}MP • {phone.batteryCapacity}mAh
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-neutral-800">{phone.priceFormatted}</span>
                      <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Action Icons & Compare Trigger */}
        <div className="flex items-center gap-3">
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
