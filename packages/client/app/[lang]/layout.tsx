import React from 'react';
import { DirectionProvider } from '@latoon/ui/components/direction';
import { Noto_Sans_Arabic, Inter } from 'next/font/google';
import { Toaster } from '@latoon/ui/components/sonner';
import Providers from '@/providers/providers-base';
import { getDirection } from '@/lib/direction';

export type LanguageParamsType = { lang: 'en' | 'ps' | 'fa' };

// English (Latin)
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  preload: false,
});

// Pashto | Farsi
const notoNaskh = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  preload: false,
});

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LanguageParamsType;
}) {
  const { lang } = await params;
  const { direction } = getDirection(lang);

  const fonts = {
    en: inter,
    ps: notoNaskh,
    fa: notoNaskh,
  };

  return (
    <html lang={lang} dir={direction} className={fonts[lang].className}>
      <body cz-shortcut-listen="true">
        <DirectionProvider dir={direction}>
          <Providers>{children}</Providers>
          <Toaster />
        </DirectionProvider>
      </body>
    </html>
  );
}
