import { AppHeader } from '@/src/components/app-header';
import AppSidebar from '@/src/components/app-sidebar';
import AppTabs from '@/src/components/app-tabs';
import { ScrollProvider } from '@/src/providers/scroll-provider';
import { Locale, LocaleParams } from '@/src/types/locale-type';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

export default function AppLayout({
   children,
   params,
}: {
   children: React.ReactNode;
   params: LocaleParams;
}) {
   const { locale } = use(params);
   setRequestLocale(locale as Locale);

   return (
      <ScrollProvider>
         <div
            id="app-scroll-container"
            className="flex h-dvh min-h-0 overflow-y-auto overflow-x-hidden"
         >
            <AppSidebar />
            <AppTabs />

            <div className="flex flex-col min-h-0 flex-1 sm:overflow-hidden">
               <AppHeader />

               <main className="flex-1 min-h-0 sm:overflow-hidden sm">
                  {children}
               </main>
            </div>
         </div>
      </ScrollProvider>
   );
}
