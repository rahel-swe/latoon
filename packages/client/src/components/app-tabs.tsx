'use client';

import { Tabs, TABS_ITEMS } from '@/src/constants/tabs-and-sidebars';
import { cn } from '@latoon/ui/lib/utils';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useActiveTab } from '../hooks/use-active-tab';
import { useAppScroll } from '../hooks/use-app-scroll';
import { useMediaQuery } from '../hooks/use-media-query';
import CreateOverlay from './create-overlay';

const AppTabs = ({ className }: { className?: string }) => {
   const t = useTranslations('Navigation');
   const { activeTab, currentRoute } = useActiveTab();
   const isMobile = useMediaQuery('(max-width:40rem)');
   const { scrollDirection } = useAppScroll();
   const { resolvedTheme } = useTheme();

   const searchParams = useSearchParams();
   const view = searchParams.get('view') ?? 'posts';

   if (!activeTab && currentRoute !== 'feed') return null;

   const isActive = (value: Tabs) =>
      currentRoute === 'feed'
         ? view === value
         : activeTab && activeTab.value === value;

   const shouldHide = isMobile && scrollDirection === 'down';
   const activeFill = resolvedTheme === 'light' ? '#171717' : '#e5e5e5';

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
            'h-16 flex items-center gap-2 justify-center',
            className
         )}
         aria-label="Main navigation"
      >
         <ul
            className="flex items-stretch rounded-full h-full px-6 gap-x-8 border bg-input/50 backdrop-blur-xl"
            id="tab-indicator"
         >
            {TABS_ITEMS.map(({ value, to, icon: Icon }) => {
               const MotionIcon = motion.create(Icon);

               return (
                  <li key={value}>
                     <Link
                        href={to}
                        prefetch={false}
                        className={cn(
                           'group flex flex-col items-center justify-center mt-3.5',
                           isActive(value)
                              ? 'text-primary'
                              : 'text-muted-foreground'
                        )}
                     >
                        <div className="flex flex-col items-center justify-center relative">
                           <MotionIcon
                              initial={false}
                              animate={{
                                 fill: isActive(value)
                                    ? activeFill
                                    : 'transparent',
                                 y: isActive(value) ? [0, -6, 0] : 0,
                              }}
                              transition={{
                                 fill: { duration: 0.7, ease: 'easeInOut' },
                                 duration: 0.45,
                                 ease: 'easeOut',
                              }}
                           />
                           <span className="text-[0.6rem] font-bold">
                              {t(value === 'posts' ? 'feed' : value)}
                           </span>
                        </div>
                     </Link>
                  </li>
               );
            })}
         </ul>
         <CreateOverlay showTitle={false} />
      </motion.nav>
   );
};

export default AppTabs;
