'use client';

import EventsPage from '@/src/app/[locale]/(app)/feed/events-page';
import { useMediaQuery } from '@/src/hooks/use-media-query';
import { useSearchParams } from 'next/navigation';
import { ReactNode } from 'react';

const FeedLayout = ({ children }: { children: ReactNode }) => {
   const searchParams = useSearchParams();
   const isMobile = useMediaQuery('(max-width:768px)');

   if (!isMobile)
      return (
         <div className="hidden sm:grid h-full min-h-0 w-full md:grid-cols-5">
            <EventsPage />
            {children}
         </div>
      );

   const view = searchParams.get('view');

   return <>{view === 'map' ? <EventsPage /> : children}</>;
};

export default FeedLayout;
