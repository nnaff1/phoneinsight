'use client';

import React from 'react';
import { DeviceDetail } from '../DeviceDetail';
import { useCompare } from '../CompareProvider';
import { useAppNavigate } from '../AppNavigation';
import { Phone } from '../../types/phone';

export function PhoneRoute({ phone }: { phone: Phone }) {
  const { ids, toggle } = useCompare();
  const { back } = useAppNavigate();

  return (
    <DeviceDetail
      key={phone.id}
      phone={phone}
      onBack={() => back('/catalog')}
      onCompare={toggle}
      isQueued={ids.includes(phone.id)}
    />
  );
}
