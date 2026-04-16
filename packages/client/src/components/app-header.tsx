'use client';

import { cn } from '@latoon/ui/lib/utils';
import { useSearchParams } from 'next/navigation';
import { useActiveTab } from '../hooks/use-active-tab';
import { useMediaQuery } from '../hooks/use-media-query';
import SearchInput from './form/search-input';
import AppHeaderSkeleton from './skeletons/app-header-skeleton';
import AppDropdownMenu from './app-dropdown-menu';
import AppLogo from './app-logo';
import { useAuthRequiredAction } from '../hooks/use-auth-required-action';
import AppHeaderEnd from './app-header-end';
import AppHeaderAuthButtons from './app-header-auth-buttons';

export const AppHeader = () => {
   const { activeTab, currentRoute } = useActiveTab();
   const isMobile = useMediaQuery('(max-width:40rem)');
   const { isAuthenticated, isPending } = useAuthRequiredAction();
   const searchParams = useSearchParams();
   const view = searchParams.get('view');

   const isMobileDetailsPage =
      isMobile && !activeTab && currentRoute !== 'feed';
   const isMapViewOnMobile = isMobile && view === 'map';

   if (isMapViewOnMobile || isMobileDetailsPage) return null;

   if (isPending) return <AppHeaderSkeleton />;

   return (
      <header
         className={cn(
            'flex gap-3 items-center justify-between sm:gap-2',
            'h-18 sm:pt-2 ps-3.5 pe-2.5 flex-1 transition-all fixed z-40 w-full'
         )}
      >
         {isMobile && !isAuthenticated && <AppLogo className="mt-1" />}

         {isMobile && isAuthenticated && <AppDropdownMenu />}
         <SearchInput className="hidden md:flex max-w-80 py-6" />
         {isAuthenticated ? <AppHeaderEnd /> : <AppHeaderAuthButtons />}
      </header>
   );
};
