import type { Metadata } from 'next';
import './app.css';
import '@latoon/ui/globals.css';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Providers from '../providers/providers-base';
import { Inter, Vazirmatn } from 'next/font/google';

export const eng = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-eng',
  preload: false,
});

export const arb = Vazirmatn({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arb',
  preload: false,
});

// optional: a default fallback
export const sans = Inter({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-sans',
  preload: false,
});

export const metadata: Metadata = {
  title: 'Latoon Social App',
  description:
    "Latoon social app will help with people to be awareness what is heppening around him and find what they lost and learn what they don't know",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${eng.variable} ${arb.variable} ${sans.variable}`}
    >
      <body suppressHydrationWarning={false}>
        <Providers>{children}</Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
