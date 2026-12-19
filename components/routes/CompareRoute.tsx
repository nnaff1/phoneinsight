'use client';

import React, { useMemo } from 'react';
import { ComparisonArena } from '../ComparisonArena';
import { arenaUrl, resolveComparePair } from '../../lib/compare';
import { useAppNavigate } from '../AppNavigation';
import { Phone } from '../../types/phone';

export function CompareRoute({ a, b }: { a?: string; b?: string }) {
  const [phoneA, phoneB] = useMemo(() => resolveComparePair(a, b), [a, b]);
  const { replace } = useAppNavigate();

  const handleChangePhones = (nextA: Phone, nextB: Phone) => {
    replace(arenaUrl(nextA, nextB));
  };

  return (
    <ComparisonArena
      phoneA={phoneA}
      phoneB={phoneB}
      onChangePhones={handleChangePhones}
    />
  );
}
