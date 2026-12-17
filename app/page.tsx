'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { HomeHero } from '../components/HomeHero';
import { TrendingGrid } from '../components/TrendingGrid';
import { DeviceDetail } from '../components/DeviceDetail';
import { ComparisonArena } from '../components/ComparisonArena';
import { CatalogView } from '../components/CatalogView';
import { CuratedEdit } from '../components/CuratedEdit';
import { CompareTray } from '../components/CompareTray';
import { InfoPage, InfoSlug, isInfoSlug } from '../components/InfoPage';
import { PHONES } from '../data/phones';
import { Phone } from '../types/phone';

type Tab = 'spotlight' | 'catalog' | 'arena' | 'edit' | 'detail' | 'info';

const NAV_TABS: Tab[] = ['spotlight', 'catalog', 'arena', 'edit'];

// The URL query string is the source of truth for the visible screen, so every
// view has a real, shareable address. `history.replaceState` does not emit an
// event on its own, hence the custom one used to notify subscribers.
const LOCATION_CHANGE_EVENT = 'techdb:locationchange';

function subscribeToLocation(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(LOCATION_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(LOCATION_CHANGE_EVENT, onChange);
  };
}

function getLocationSnapshot() {
  return window.location.search;
}

function getServerLocationSnapshot() {
  return '';
}

function navigateTo(url: string) {
  window.history.replaceState(window.history.state, '', url);
  window.dispatchEvent(new Event(LOCATION_CHANGE_EVENT));
}

const DEFAULT_COMPARE_IDS: [string, string] = ['galaxy-s24-ultra', 'iphone-15-pro-max'];

interface Route {
  tab: Tab;
  phone: Phone;
  page?: InfoSlug;
  compareA: Phone;
  compareB: Phone;
}

/** Resolves the comparison pair from the URL, always returning two distinct devices. */
function resolveComparePair(params: URLSearchParams): [Phone, Phone] {
  const requestedA = PHONES.find((p) => p.id === params.get('a'));
  const requestedB = PHONES.find((p) => p.id === params.get('b'));
  const fallbackA = PHONES.find((p) => p.id === DEFAULT_COMPARE_IDS[0]) ?? PHONES[0];
  const fallbackB =
    PHONES.find((p) => p.id === DEFAULT_COMPARE_IDS[1] && p.id !== fallbackA.id) ??
    PHONES.find((p) => p.id !== fallbackA.id) ??
    PHONES[1];

  let phoneA = requestedA ?? fallbackA;
  let phoneB = requestedB ?? fallbackB;

  if (phoneA.id === phoneB.id) {
    const alternative = PHONES.find((p) => p.id !== phoneA.id) ?? fallbackB;
    if (requestedB && !requestedA) {
      phoneA = alternative;
    } else {
      phoneB = alternative;
    }
  }

  return [phoneA, phoneB];
}

/** Reads the view encoded in the URL, so shared links open the right screen. */
function parseRoute(search: string): Route {
  const params = new URLSearchParams(search);
  const [compareA, compareB] = resolveComparePair(params);
  const phoneId = params.get('phone');

  if (phoneId) {
    const phone = PHONES.find((p) => p.id === phoneId);
    if (phone) return { tab: 'detail', phone, compareA, compareB };
  }

  const page = params.get('page');
  if (isInfoSlug(page)) {
    return { tab: 'info', phone: PHONES[0], page, compareA, compareB };
  }

  const view = params.get('view');
  if (view && NAV_TABS.includes(view as Tab)) {
    return { tab: view as Tab, phone: PHONES[0], compareA, compareB };
  }

  return { tab: 'spotlight', phone: PHONES[0], compareA, compareB };
}

/** Builds the shareable URL for a given view. */
function buildUrl(tab: Tab, phone: Phone, compare?: [Phone, Phone]): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';

  if (tab === 'detail') {
    url.searchParams.set('phone', phone.id);
  } else if (tab !== 'spotlight') {
    url.searchParams.set('view', tab);
  }

  // Spotlight and Arena share one comparison pair, so their links can
  // deep-link an exact head-to-head matchup (`?a=...&b=...`).
  if (compare && (tab === 'spotlight' || tab === 'arena')) {
    const [phoneA, phoneB] = compare;
    if (phoneA.id !== DEFAULT_COMPARE_IDS[0]) url.searchParams.set('a', phoneA.id);
    if (phoneB.id !== DEFAULT_COMPARE_IDS[1]) url.searchParams.set('b', phoneB.id);
  }

  return url.toString();
}

/** Builds the shareable URL for a studio information page. */
function buildInfoUrl(slug: InfoSlug): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('page', slug);
  return url.toString();
}

export default function Home() {
  const search = useSyncExternalStore(
    subscribeToLocation,
    getLocationSnapshot,
    getServerLocationSnapshot
  );
  const route = useMemo(() => parseRoute(search), [search]);
  const activeTab = route.tab;
  const selectedPhone = route.phone;
  const comparePhoneA = route.compareA;
  const comparePhoneB = route.compareB;

  const [compareQueue, setCompareQueue] = useState<Phone[]>([]);
  const compareIds = useMemo(() => compareQueue.map((p) => p.id), [compareQueue]);

  // Navigation handlers
  const handleSelectTab = (tab: Exclude<Tab, 'detail' | 'info'>) => {
    navigateTo(buildUrl(tab, selectedPhone, [comparePhoneA, comparePhoneB]));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDetail = (phone: Phone) => {
    navigateTo(buildUrl('detail', phone));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigatePage = (slug: InfoSlug) => {
    navigateTo(buildInfoUrl(slug));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /** Mirrors the current comparison pair into the URL so it is deep-linkable. */
  const handleChangeCompare = (phoneA: Phone, phoneB: Phone) => {
    navigateTo(buildUrl(activeTab, selectedPhone, [phoneA, phoneB]));
  };

  const handleStartCompare = (phoneA: Phone, phoneB: Phone) => {
    setCompareQueue([]);
    navigateTo(buildUrl('arena', selectedPhone, [phoneA, phoneB]));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /** Adds or removes a device from the comparison queue (max 2). */
  const handleToggleCompare = (phone: Phone) => {
    setCompareQueue((queue) => {
      if (queue.some((p) => p.id === phone.id)) {
        return queue.filter((p) => p.id !== phone.id);
      }
      if (queue.length >= 2) {
        // Queue is full: drop the oldest pick and keep the newest selection.
        return [queue[1], phone];
      }
      return [...queue, phone];
    });
  };

  const handleRemoveFromCompare = (phoneId: string) => {
    setCompareQueue((queue) => queue.filter((p) => p.id !== phoneId));
  };

  const handleClearCompare = () => setCompareQueue([]);

  const handleCompareQueued = () => {
    if (compareQueue.length >= 2) {
      handleStartCompare(compareQueue[0], compareQueue[1]);
    }
  };

  /** Opens the Arena with the queued devices when available. */
  const handleOpenArena = () => {
    if (compareQueue.length >= 2) {
      handleStartCompare(compareQueue[0], compareQueue[1]);
      return;
    }
    if (compareQueue.length === 1) {
      const queued = compareQueue[0];
      const partner = queued.id === comparePhoneB.id ? comparePhoneA : comparePhoneB;
      handleStartCompare(queued, partner);
      return;
    }
    handleSelectTab('arena');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      {/* Precision Sticky Navigation */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onSelectPhone={handleOpenDetail}
        compareCount={compareQueue.length}
        onOpenCompare={handleOpenArena}
      />

      {/* Main Interactive Screen Router */}
      <main className={`flex-1 ${compareQueue.length > 0 ? 'pb-32' : ''}`}>
        {activeTab === 'spotlight' && (
          <div>
            <HomeHero
              featuredPhone={PHONES[0]}
              phoneA={comparePhoneA}
              phoneB={comparePhoneB}
              onChangeCompare={handleChangeCompare}
              onExplore={handleOpenDetail}
              onCompare={handleStartCompare}
            />
            <TrendingGrid
              phones={PHONES}
              onSelectPhone={handleOpenDetail}
              onViewAll={() => handleSelectTab('catalog')}
              onToggleCompare={handleToggleCompare}
              compareIds={compareIds}
            />
          </div>
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            phones={PHONES}
            onSelectPhone={handleOpenDetail}
            onToggleCompare={handleToggleCompare}
            compareIds={compareIds}
          />
        )}

        {activeTab === 'arena' && (
          <ComparisonArena
            phoneA={comparePhoneA}
            phoneB={comparePhoneB}
            onChangePhones={handleChangeCompare}
            onSelectPhone={handleOpenDetail}
          />
        )}

        {activeTab === 'edit' && (
          <CuratedEdit
            phones={PHONES}
            onSelectPhone={handleOpenDetail}
            onToggleCompare={handleToggleCompare}
            compareIds={compareIds}
          />
        )}

        {activeTab === 'detail' && (
          <DeviceDetail
            key={selectedPhone.id}
            phone={selectedPhone}
            onBack={() => handleSelectTab('catalog')}
            onCompare={handleToggleCompare}
            isQueued={compareIds.includes(selectedPhone.id)}
          />
        )}

        {activeTab === 'info' && (
          <InfoPage
            key={route.page}
            slug={route.page ?? 'about'}
            onBack={() => handleSelectTab('spotlight')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigatePage={handleNavigatePage} />

      {compareQueue.length > 0 && (
        <CompareTray
          phones={compareQueue}
          onRemove={handleRemoveFromCompare}
          onClear={handleClearCompare}
          onCompare={handleCompareQueued}
        />
      )}
    </div>
  );
}
