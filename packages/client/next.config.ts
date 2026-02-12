import type { NextConfig } from 'next';
import path from 'path';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname, '../../'),

    resolveAlias: {
      '@latoon/ui': path.resolve(__dirname, '../../packages/ui'),
      // Add other workspace packages
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'durpansvkjzwsxmewlvu.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
