import { franc } from 'franc';

/**
 * Returns true if the text is Arabic-script (Arabic, Pashto, Farsi/Dari, Urdu).
 * Otherwise returns false.
 */
export const isArabicScript = (text: string): boolean => {
  if (!text) return false;

  const code = franc(text.trim(), {
    only: ['ar', 'ps', 'fa', 'urd'],
    minLength: 3,
  });

  return ['ar', 'fa', 'ps', 'urd'].includes(code);
};
