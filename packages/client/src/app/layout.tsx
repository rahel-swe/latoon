import type { Metadata } from 'next';
import './app.css';
import '@latoon/ui/globals.css';
import { Inter, Vazirmatn } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, setRequestLocale } from 'next-intl/server';
import { getDirection } from '../lib/direction';
import NuqsProvider from '../providers/nuqs-provider';
import QueryProvider from '../providers/query-provider';
import { ThemeProvider } from '../providers/theme-provider';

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

// for meta translation
// export async function generateMetadata() {
//   const t = await getTranslations('App');
//   return {
//     title: t('name'),
//   };
// }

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
  const locale = await getLocale();

  const { direction } = getDirection(locale);
  const fonts = {
    en: eng,
    ps: arb,
    fa: arb,
  };

  setRequestLocale(locale);

  return (
    <html
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${eng.variable} ${arb.variable} ${sans.variable} ${fonts[locale].className}`}
    >
      <body suppressHydrationWarning lang={locale} dir={direction}>
        <ThemeProvider>
          <NextIntlClientProvider>
            <NuqsProvider>
              <QueryProvider>{children}</QueryProvider>
            </NuqsProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
