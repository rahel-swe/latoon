import en from '../messages/en.json';

export type Translations = typeof en;

export type Locale = 'en' | 'ps' | 'fa';

export type LocaleParams = Promise<{ locale: string }>;
