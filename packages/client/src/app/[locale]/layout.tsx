import { routing } from '@/src/i18n/routing';
import { getDirection } from '@/src/lib/direction';
import { LocaleParams } from '@/src/types/locale-type';
import { DirectionProvider } from '@latoon/ui/components/direction';
import { Toaster } from '@latoon/ui/components/sonner';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import React from 'react';

type Props = {
  children: React.ReactNode;
  params: LocaleParams;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const { direction } = getDirection(locale);
  setRequestLocale(locale);

  return (
    <DirectionProvider dir={direction}>
      {children}
      <Toaster />
      <Analytics />
      <SpeedInsights />
    </DirectionProvider>
  );
}
