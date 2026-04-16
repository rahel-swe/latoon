export const detectDirection = (lang: 'en' | 'ps' | 'fa') => {
   const direction: 'rtl' | 'ltr' = ['ps', 'fa'].includes(lang) ? 'rtl' : 'ltr';

   return {
      direction,
   };
};
