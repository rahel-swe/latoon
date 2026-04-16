import { useFormatter, useLocale } from 'next-intl';

export const useLocaleNumberFormatter = () => {
   const formatter = useFormatter();
   const locale = useLocale();

   const options = locale === 'ps' ? { numberingSystem: 'arabext' } : undefined;

   const formatNumber = (value: number) => formatter.number(value, options);

   return { formatNumber };
};
