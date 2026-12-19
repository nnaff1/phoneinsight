'use client';

import React from 'react';
import { CuratedEdit } from '../CuratedEdit';
import { PHONES } from '../../data/phones';
import { useCompare } from '../CompareProvider';

export function EditRoute() {
  const { ids, toggle } = useCompare();

  return <CuratedEdit phones={PHONES} onToggleCompare={toggle} compareIds={ids} />;
}
