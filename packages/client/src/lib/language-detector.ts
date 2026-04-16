import { franc } from 'franc';

export type LanguageScript = 'arabic' | 'latin';

export const detectLanguageScript = (
   text: string,
   wordsCount = 1
): LanguageScript => {
   if (!text) return 'latin';

   const firstWords = text.trim().split(/\s+/).slice(0, wordsCount).join(' ');

   const code = franc(firstWords, {
      only: ['ar', 'ps', 'fa', 'urd'],
      minLength: wordsCount,
   });

   const isArabic = ['ar', 'fa', 'ps', 'urd'].includes(code);

   return isArabic ? 'arabic' : 'latin';
};
