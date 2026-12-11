// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
'use client';

import React from 'react';
import { CiceroProvider } from '@cicero-zcash/react';
import { StudioSettingsProvider } from '@/context/StudioSettingsContext';

export const ClientProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <CiceroProvider initialNetwork="testnet" appName="Cicero Studio" autoConnect={true}>
      <StudioSettingsProvider>{children}</StudioSettingsProvider>
    </CiceroProvider>
  );
};
