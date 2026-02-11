import React from 'react';
import { DirectionProvider } from '@latoon/ui/components/direction';
import { Inter, Noto_Naskh_Arabic } from 'next/font/google';
import { Toaster } from '@latoon/ui/components/sonner';

// English (Latin)
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  preload: false,
});

// Pashto | Farsi
const notoNaskh = Noto_Naskh_Arabic({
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
  params: { lang: 'en' | 'ps' | 'fa' };
}) {
  const par = await params;

  const isRtl = ['ps', 'fa'].includes(par.lang);

  const fonts = {
    en: inter,
    ps: notoNaskh,
    fa: notoNaskh,
  };

  return (
    <html lang={par.lang} dir={isRtl ? 'rtl' : 'ltr'}>
      <body className={`${fonts[par.lang].className}`}>
        <DirectionProvider dir={isRtl ? 'rtl' : 'ltr'}>
          {children}
          <Toaster />
        </DirectionProvider>
      </body>
    </html>
  );
}
