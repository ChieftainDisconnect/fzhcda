// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export type { ZcashAddressType, ZcashNetwork, Zip321PaymentRequest } from '@cicero-zcash/core';

export type CiceroTheme = 'supabase' | 'emerald' | 'dark' | 'light' | 'gold' | 'cyber';

export type CiceroButtonVariant = 'primary' | 'outline' | 'dark' | 'ghost' | 'gradient' | 'gold';

export type CiceroButtonRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

export type CiceroButtonSize = 'sm' | 'md' | 'lg';

export interface CiceroButtonAppearance {
  variant: CiceroButtonVariant;
  size: CiceroButtonSize;
  radius: CiceroButtonRadius;
  showBalance: boolean;
  showNetwork: boolean;
  showIcon: boolean;
  accentColor: string;
}
