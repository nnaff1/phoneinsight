'use client';

import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { HomeHero } from '../components/HomeHero';
import { TrendingGrid } from '../components/TrendingGrid';
import { DeviceDetail } from '../components/DeviceDetail';
import { ComparisonArena } from '../components/ComparisonArena';
import { CatalogView } from '../components/CatalogView';
import { CuratedEdit } from '../components/CuratedEdit';
import { PHONES, getPhoneById } from '../data/phones';
import { Phone } from '../types/phone';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'spotlight' | 'catalog' | 'arena' | 'edit' | 'detail'>('spotlight');
  const [selectedPhone, setSelectedPhone] = useState<Phone>(PHONES[0]);
  const [arenaPhoneA, setArenaPhoneA] = useState<Phone>(PHONES[1]); // iPhone 15 Pro Max
  const [arenaPhoneB, setArenaPhoneB] = useState<Phone>(PHONES[0]); // Galaxy S24 Ultra
  const [compareQueue, setCompareQueue] = useState<Phone[]>([]);

  // Navigation handlers
  const handleOpenDetail = (phone: Phone) => {
    setSelectedPhone(phone);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartCompare = (phoneA: Phone, phoneB: Phone) => {
    setArenaPhoneA(phoneA);
    setArenaPhoneB(phoneB);
    setActiveTab('arena');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCompare = (phone: Phone) => {
    if (!compareQueue.find(p => p.id === phone.id)) {
      const next = [...compareQueue, phone];
      setCompareQueue(next);
      if (next.length >= 2) {
        handleStartCompare(next[0], next[1]);
        setCompareQueue([]);
        return;
      }
    }
    // If only 1, compare with S24 Ultra or iPhone
    const opponent = phone.id === PHONES[0].id ? PHONES[1] : PHONES[0];
    handleStartCompare(phone, opponent);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      {/* Precision Sticky Navigation */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectPhone={handleOpenDetail}
        compareCount={compareQueue.length}
        onOpenCompare={() => setActiveTab('arena')}
      />

      {/* Main Interactive Screen Router */}
      <main className="flex-1">
        {activeTab === 'spotlight' && (
          <div>
            <HomeHero
              featuredPhone={PHONES[0]}
              onExplore={handleOpenDetail}
              onCompare={handleStartCompare}
            />
            <TrendingGrid
              phones={PHONES}
              onSelectPhone={handleOpenDetail}
              onViewAll={() => setActiveTab('catalog')}
              onCompareWith={(p) => handleStartCompare(p, PHONES[0])}
            />
          </div>
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            phones={PHONES}
            onSelectPhone={handleOpenDetail}
            onComparePhone={(p) => handleStartCompare(p, PHONES[0])}
          />
        )}

        {activeTab === 'arena' && (
          <ComparisonArena
            initialPhoneA={arenaPhoneA}
            initialPhoneB={arenaPhoneB}
            onSelectPhone={handleOpenDetail}
          />
        )}

        {activeTab === 'edit' && (
          <CuratedEdit
            phones={PHONES}
            onSelectPhone={handleOpenDetail}
          />
        )}

        {activeTab === 'detail' && (
          <DeviceDetail
            phone={selectedPhone}
            onBack={() => setActiveTab('catalog')}
            onCompare={(p) => handleStartCompare(p, PHONES[0].id === p.id ? PHONES[1] : PHONES[0])}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
