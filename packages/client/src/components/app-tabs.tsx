'use client';

import { Tabs, TABS_ITEMS } from '@/src/constants/tabs-and-sidebars';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useActiveTab } from '../hooks/use-active-tab';
import { useMediaQuery } from '../hooks/use-media-query';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useAppScroll } from '../hooks/use-app-scroll';
import { motion } from 'framer-motion';
import CreateOverlay from './create-overlay';

const AppTabs = ({ className }: { className?: string }) => {
   const t = useTranslations('Navigation');
   const { activeTab, currentRoute } = useActiveTab();
   const isMobile = useMediaQuery('(max-width:40rem)');
   const { scrollDirection } = useAppScroll();

   const searchParams = useSearchParams();
   const view = searchParams.get('view') ?? 'posts';

   useEffect(() => {}, []);

   if (!activeTab && currentRoute !== 'feed') return null;

   const isActive = (value: Tabs) =>
      currentRoute === 'feed'
         ? view === value
         : activeTab && activeTab.value === value;
   const shouldHide = isMobile && scrollDirection === 'down';

   return (
      <motion.nav
         initial={false}
         animate={{
            y: shouldHide ? 100 : 0,
            opacity: shouldHide ? 0.8 : 1,
            scale: shouldHide ? 0.96 : 1,
         }}
         transition={{
            y: { type: 'spring', stiffness: 360, damping: 25 },
            opacity: { duration: 0.2 },
            scale: { duration: 0.25 },
         }}
         className={cn(
            'fixed inset-x-0 bottom-2 z-30 sm:hidden',
            'h-16 flex items-center justify-between mx-2',
            className
         )}
         aria-label="Main navigation"
      >
         <ul
            className="flex items-stretch rounded-full h-full px-6 gap-x-8 border bg-input/50 backdrop-blur-xl mx-auto"
            id="tab-indicator"
         >
            {TABS_ITEMS.map(({ value, to, icon: Icon }) => {
               return (
                  <li key={value} className="flex-1">
                     <Link
                        href={to}
                        prefetch={false}
                        className={cn(
                           'group flex flex-col items-center justify-center mt-4',

                           isActive(value)
                              ? 'text-primary'
                              : 'text-muted-foreground'
                        )}
                     >
                        <div className="flex flex-col items-center justify-center relative">
                           <Icon
                              className={cn(
                                 'size-6 relative z-10 mt-0.5',
                                 isActive(value)
                                    ? 'text-background'
                                    : 'text-foreground'
                              )}
                              strokeWidth={2}
                           />
                           {/* <span className='text-[0.6rem] font-bold'>
                    {t(value === 'posts' ? 'feed' : value)}
                  </span> */}
                           {isActive(value) && (
                              <motion.span
                                 layoutId="tab-indicator"
                                 transition={{
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 25,
                                 }}
                                 className="absolute size-11.5 -bottom-3 rounded-full bg-primary z-5"
                              />
                           )}
                        </div>
                     </Link>
                  </li>
               );
            })}
         </ul>
         <CreateOverlay />
      </motion.nav>
   );
};

export default AppTabs;
