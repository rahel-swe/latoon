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
            port: '',
            pathname: '**',
         },
      ],
   },
};

const withNextIntl = createNextIntlPlugin({
   experimental: {
      createMessagesDeclaration: './src/messages/en.json',
   },
});

export default withNextIntl(nextConfig);
