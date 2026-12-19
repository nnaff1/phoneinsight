'use client';

import React from 'react';
import { InfoPage } from '../InfoPage';
import { useAppNavigate } from '../AppNavigation';
import { InfoSlug } from '../../lib/info';

export function InfoRoute({ slug }: { slug: InfoSlug }) {
  const { back } = useAppNavigate();

  return <InfoPage key={slug} slug={slug} onBack={() => back('/')} />;
}
