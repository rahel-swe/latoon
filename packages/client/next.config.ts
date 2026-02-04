import type { NextConfig } from 'next';
import path from 'path';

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

export default nextConfig;
