import { useFormatter, useLocale } from 'next-intl';

export const useLocaleDateFormatter = (dateTime: Date) => {
   const formater = useFormatter();
   const parsedDateTime = new Date(dateTime);
   const locale = useLocale();
   const numberingSystem = ['ps', 'fa'].includes(locale) ? 'arabext' : 'latn';

   const date = formater.dateTime(parsedDateTime, {
      numberingSystem,
   });

   const time = formater.dateTime(parsedDateTime, {
      hour: 'numeric',
      minute: 'numeric',
      numberingSystem,
   });

   const fullDateTime = formater.dateTime(parsedDateTime, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      numberingSystem,
   });

   return { time, date, fullDateTime };
};
