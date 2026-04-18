'use client';

import { SIDEBAR_ITEMS } from '@/src/constants/tabs-and-sidebars';
import { useMediaQuery } from '@/src/hooks/use-media-query';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import { useSearchParams, useSelectedLayoutSegment } from 'next/navigation';
import { Link } from '../i18n/navigation';
import CreateOverlay from './create-overlay';
import SignOutButton from './sign-out-button';
import SidebarActiveIndicator from './sidebar-active-indicator';
import AppLogo from './app-logo';
import {
   Tooltip,
   TooltipContent,
   TooltipProvider,
   TooltipTrigger,
} from '@latoon/ui/components/tooltip';

const AppSidebar = () => {
   const tNavigation = useTranslations('Navigation');
   const isMobile = useMediaQuery('(max-width:640px)');

   const searchParams = useSearchParams();
   const view = searchParams.get('view');

   const segment = useSelectedLayoutSegment();

   const isActive = (value: string) => {
      if (value === 'posts') return segment === 'feed';
      return segment === value;
   };

   if (isMobile || (isMobile && view === 'map')) return null;

   return (
      <div className="hidden sm:block w-18 py-2 ms-2">
         <div
            className={cn(
               'flex flex-col items-center  py-4 gap-y-4 border h-full min-h-0 w-full rounded-4xl'
            )}
         >
            <AppLogo className="my-1" title={false} />

            <CreateOverlay />

            <div
               id="sidebar-indicator"
               className="flex-1 min-h-0 w-full overflow-y-auto app-scrollbar-style scrollbar-track-rounded-full scrollbar-w-0.5 flex flex-col items-center gap-y-6 px-2 py-3"
            >
               <TooltipProvider delayDuration={200}>
                  {SIDEBAR_ITEMS.map(({ value, to, icon: Icon }) => {
                     return (
                        <Tooltip key={value}>
                           <TooltipTrigger asChild>
                              <Link href={to} className="relative">
                                 {/* Indicator */}
                                 <SidebarActiveIndicator
                                    isActive={isActive(value)}
                                 />

                                 <div
                                    className={cn(
                                       'transition-all duration-200 text-center flex flex-col items-center gap-0.5',
                                       isActive(value)
                                          ? 'text-background'
                                          : 'text-foreground'
                                    )}
                                 >
                                    <Icon className="size-5.5" />
                                 </div>
                              </Link>
                           </TooltipTrigger>

                           <TooltipContent side="right" className="text-xs">
                              {tNavigation(value === 'posts' ? 'feed' : value)}
                           </TooltipContent>
                        </Tooltip>
                     );
                  })}
               </TooltipProvider>
            </div>
            <SignOutButton
               iconClassName="size-4 text-foreground"
               className="w-min"
            />
         </div>
      </div>
   );
};

export default AppSidebar;
