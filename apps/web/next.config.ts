// free signals: https://194-242-56-10.sslip.io/m/gh
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@cicero-zcash/react', '@cicero-zcash/core'],
  reactStrictMode: true,
};

export default nextConfig;
