'use client';

import React from 'react';
import { CatalogView } from '../CatalogView';
import { PHONES } from '../../data/phones';
import { useCompare } from '../CompareProvider';

export function CatalogRoute() {
  const { ids, toggle } = useCompare();

  return <CatalogView phones={PHONES} onToggleCompare={toggle} compareIds={ids} />;
}
