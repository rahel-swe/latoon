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
};

export default nextConfig;
