'use client';

import { ProgressProvider as AppProgressProvider } from '@bprogress/next/app';
import { useLocale } from 'next-intl';
import { detectDirection } from '../lib/direction-detector';
import { useTheme } from 'next-themes';

const ProgressProvider = ({ children }: { children: React.ReactNode }) => {
   const locale = useLocale();
   const { direction } = detectDirection(locale);
   const { theme } = useTheme();

   return (
      <AppProgressProvider
         height="2px"
         color={theme === 'light' ? '#141414' : '#f6f8f8'}
         options={{ showSpinner: false, direction }}
         shallowRouting
      >
         {children}
      </AppProgressProvider>
   );
};

export default ProgressProvider;
