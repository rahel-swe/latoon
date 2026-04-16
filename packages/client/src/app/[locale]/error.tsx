'use client';

import { useTranslations } from 'next-intl';
import ReloadButton from '@/src/components/reload-button';

const AppErrorPage = ({ message }: { message?: string }) => {
   const tErrorPage = useTranslations('App.ErrorPage');

   return (
      <div className="flex h-dvh items-center justify-center">
         <div className="grid max-w-lg gap-4 p-10 text-center">
            <div>
               <h1 className="mt-4 text-6xl font-semibold">
                  {tErrorPage('title')}
               </h1>
               <h3 className="text-xl font-semibold mt-2">
                  {tErrorPage('subtitle')}
               </h3>
            </div>

            <p className="text-sm text-muted-foreground max-w-xs mt-4">
               {tErrorPage('message')}
            </p>

            {message && (
               <p className="text-sm font-medium text-red-400">{message}</p>
            )}

            <ReloadButton />
         </div>
      </div>
   );
};

export default AppErrorPage;
