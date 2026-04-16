import { useLocale } from 'next-intl';
import { detectDirection } from '@/src/lib/direction-detector';
import { detectLanguageScript } from '@/src/lib/language-detector';

const SCRIPT_CLASS_MAP: Record<string, string> = {
   arabic: 'text-right font-arb',
   latin: 'text-left font-eng',
};

export const useLocaleTextStyle = () => {
   const locale = useLocale();

   const localeStyle = (content?: string, wordsCount?: number) => {
      if (!content) {
         const direction = locale ? detectDirection(locale).direction : 'ltr';
         return { dir: direction, localeClassName: '' };
      }

      const script = detectLanguageScript(content, wordsCount);
      const direction = script === 'arabic' ? 'rtl' : 'ltr';

      return {
         dir: direction,
         localeClassName: SCRIPT_CLASS_MAP[script],
      };
   };

   return { localeStyle };
};
