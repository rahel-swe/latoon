import en from '../messages/en.json';

export type Messages = typeof en;

export type LocaleType = 'en' | 'ps' | 'fa';

export type LocaleParams = Promise<{ locale: LocaleType }>;
