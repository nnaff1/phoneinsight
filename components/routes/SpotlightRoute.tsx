'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { HomeHero } from '../HomeHero';
import { TrendingGrid } from '../TrendingGrid';
import { PHONES } from '../../data/phones';
import { arenaUrl, resolveComparePair, spotlightUrl } from '../../lib/compare';
import { SPOTLIGHT_PHONES, wrapSpotlightIndex } from '../../lib/spotlight';
import { useCompare } from '../CompareProvider';
import { useAppNavigate } from '../AppNavigation';
import { Phone } from '../../types/phone';

export function SpotlightRoute({ a, b }: { a?: string; b?: string }) {
  const [phoneA, phoneB] = useMemo(() => resolveComparePair(a, b), [a, b]);
  const { ids, toggle } = useCompare();
  const { push, replace } = useAppNavigate();
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const featuredPhone = SPOTLIGHT_PHONES[spotlightIndex] ?? PHONES[0];

  const handleSelectSpotlight = useCallback((nextIndex: number) => {
    setSpotlightIndex(wrapSpotlightIndex(nextIndex, SPOTLIGHT_PHONES.length));
  }, []);

  const handleChangeCompare = (nextA: Phone, nextB: Phone) => {
    replace(spotlightUrl(nextA, nextB));
  };

  const handleStartCompare = (nextA: Phone, nextB: Phone) => {
    push(arenaUrl(nextA, nextB));
  };

  const handleOpenDetail = (phone: Phone) => {
    push(`/phones/${phone.id}`);
  };

  return (
    <div>
      <HomeHero
        featuredPhone={featuredPhone}
        spotlightPhones={SPOTLIGHT_PHONES}
        spotlightIndex={spotlightIndex}
        onSelectSpotlight={handleSelectSpotlight}
        phoneA={phoneA}
        phoneB={phoneB}
        onChangeCompare={handleChangeCompare}
        onExplore={handleOpenDetail}
        onCompare={handleStartCompare}
      />
      <TrendingGrid
        phones={PHONES}
        excludeId={featuredPhone.id}
        onViewAll={() => push('/catalog')}
        onToggleCompare={toggle}
        compareIds={ids}
      />
    </div>
  );
}
