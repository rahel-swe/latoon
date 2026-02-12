import React from 'react';
import { DirectionProvider } from '@latoon/ui/components/direction';
import { Noto_Sans_Arabic, Inter } from 'next/font/google';
import { Toaster } from '@latoon/ui/components/sonner';
import Providers from '@/src/providers/providers-base';
import { getDirection } from '@/src/lib/direction';
import { hasLocale } from 'next-intl';
import { routing } from '@/src/i18n/routing';
import { notFound } from 'next/navigation';

export type Locales = 'en' | 'ps' | 'fa';
export type LocaleParams = Promise<{ locale: Locales }>;

type Props = {
  children: React.ReactNode;
  params: LocaleParams;
};

const eng = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-eng',
  preload: false,
});

const arb = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arb',
  preload: false,
});

// optional: a default fallback
const sans = Inter({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-sans',
  preload: false,
});

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const { direction } = getDirection(locale);
  const fonts = {
    en: eng,
    ps: arb,
    fa: arb,
  };

  return (
    <html lang={locale} dir={direction}>
      <body
        cz-shortcut-listen="true"
        className={`${eng.variable} ${arb.variable} ${sans.variable} ${fonts[locale].className}`}
      >
        <DirectionProvider dir={direction}>
          <Providers>{children}</Providers>
          <Toaster />
        </DirectionProvider>
      </body>
    </html>
  );
}
