import React from 'react';
import { DirectionProvider } from '@latoon/ui/components/direction';
import { Toaster } from '@latoon/ui/components/sonner';
import { detectDirection } from '@/src/lib/direction-detector';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { routing } from '@/src/i18n/routing';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { LocaleParams } from '@/src/types/locale-type';
import { arb, eng, inter } from '../layout';
import QueryProvider from '@/src/providers/tanstack-query';
import ThemeProvider from '@/src/providers/next-theme';
import ProgressProvider from '@/src/providers/bprogress';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

type Props = {
   children: React.ReactNode;
   params: LocaleParams;
};

export default async function LocaleLayout({ children, params }: Props) {
   const { locale } = await params;
   if (!hasLocale(routing.locales, locale)) notFound();

   const { direction } = detectDirection(locale);
   const fonts = {
      en: eng,
      ps: arb,
      fa: arb,
   };

   setRequestLocale(locale);

   return (
      <html
         lang={locale}
         dir={direction}
         suppressHydrationWarning
         data-scroll-behavior="smooth"
         className={`${eng.variable} ${arb.variable} ${inter.variable}`}
      >
         <body
            suppressHydrationWarning
            className={`${fonts[locale].className}`}
         >
            <NextIntlClientProvider>
               <ThemeProvider>
                  <ProgressProvider>
                     <NuqsAdapter>
                        <QueryProvider>
                           <DirectionProvider dir={direction}>
                              {children}
                              <Toaster />
                              <Analytics />
                              <SpeedInsights />
                           </DirectionProvider>
                        </QueryProvider>
                     </NuqsAdapter>
                  </ProgressProvider>
               </ThemeProvider>
            </NextIntlClientProvider>
         </body>
      </html>
   );
}
