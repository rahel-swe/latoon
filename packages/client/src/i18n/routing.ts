import { defineRouting } from 'next-intl/routing';
import { Locale } from '../types/locale-type';

export const locales: Locale[] = ['en', 'ps', 'fa'];

export const routing = defineRouting({
   locales: locales,
   defaultLocale: 'en',
});
