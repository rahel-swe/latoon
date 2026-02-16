import React from 'react';
import { DirectionProvider } from '@latoon/ui/components/direction';
import { Toaster } from '@latoon/ui/components/sonner';
import { getDirection } from '@/src/lib/direction';
import { hasLocale } from 'next-intl';
import { routing } from '@/src/i18n/routing';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { LocaleParams } from '@/src/types/locale-type';
import { arb, eng } from '../layout';

type Props = {
  children: React.ReactNode;
  params: LocaleParams;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const { direction } = getDirection(locale);
  const fonts = {
    en: eng,
    ps: arb,
    fa: arb,
  };

  setRequestLocale(locale);

  return (
    <body
      lang={locale}
      dir={direction}
      className={fonts[locale].className}
      suppressHydrationWarning
    >
      <DirectionProvider dir={direction}>
        {children}
        <Toaster />
      </DirectionProvider>
    </body>
  );
}
