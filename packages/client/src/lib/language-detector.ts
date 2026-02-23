import { franc } from 'franc';

export const isArabicFirstWords = (text: string, wordsCount = 1): boolean => {
  if (!text) return false;

  const firstWords = text
    .trim()
    .split(/\s+/) // split by whitespace
    .slice(0, wordsCount)
    .join(' ');

  const code = franc(firstWords, {
    only: ['ar', 'ps', 'fa', 'urd'],
    minLength: 1,
  });

  return ['ar', 'fa', 'ps', 'urd'].includes(code);
};
