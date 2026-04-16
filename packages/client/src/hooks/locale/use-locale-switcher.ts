'use client';

import { useLocale } from 'next-intl';
import { locales, routing } from '@/src/i18n/routing';
import { useEffect, useRef, useState, useCallback } from 'react';
import {
   usePathname,
   useRouter as useNextIntlRouter,
} from '@/src/i18n/navigation';
import { useParams } from 'next/navigation';
import { Locale } from '@/src/types/locale-type';
import { useRouter as useBProgressRouter } from '@bprogress/next/app';

type UseLocaleSwitcherReturn = {
   locale: Locale;
   groupLabel: string;
   labels: Record<Locale, { groupLabel: string; itemLabel: string }>;
   localesList: Locale[];
   onLocaleChange: (selected: Locale) => void;
};

const labels: Record<
   Locale,
   {
      groupLabel: string;
      itemLabel: string;
   }
> = {
   en: {
      groupLabel: 'Select your app language',
      itemLabel: 'English',
   },
   ps: {
      groupLabel: 'د اپلیکیشن ژبه وټاکئ',
      itemLabel: 'پښتو',
   },
   fa: {
      groupLabel: 'زبان برنامه را انتخاب کنید',
      itemLabel: 'فارسی',
   },
};

export const useLocaleSwitcher = (): UseLocaleSwitcherReturn => {
   const router = useBProgressRouter({
      customRouter: useNextIntlRouter,
   });

   const pathname = usePathname();
   const params = useParams();
   const locale = useLocale() as Locale;

   const indexRef = useRef(Math.max(0, locales.indexOf(locale)));
   if (indexRef.current === -1) indexRef.current = 0;

   const [groupLabel, setGroupLabel] = useState(labels[locale].groupLabel);

   useEffect(() => {
      let idx = locales.indexOf(locale);
      if (idx === -1) idx = 0;

      indexRef.current = idx;
      setGroupLabel(labels[locales[indexRef.current]].groupLabel);

      const interval = window.setInterval(() => {
         indexRef.current = (indexRef.current + 1) % locales.length;

         const nextLocale = locales[indexRef.current];
         setGroupLabel(labels[nextLocale].groupLabel);
      }, 1500);

      return () => clearInterval(interval);
   }, [locale]);

   const onLocaleChange = useCallback(
      (selectedLocale: Locale) => {
         if (selectedLocale === locale) return;

         router.replace(
            // @ts-expect-error route params are consistent
            { pathname, params },
            {
               locale: selectedLocale,
               startPosition: 0.3,
            }
         );
      },
      [locale, pathname, params, router]
   );

   return {
      locale,
      groupLabel,
      labels,
      localesList: routing.locales as Locale[],
      onLocaleChange,
   };
};
