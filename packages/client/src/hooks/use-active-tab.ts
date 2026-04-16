import { useMemo } from 'react';
import { usePathname } from '../i18n/navigation';
import { SIDEBAR_ITEMS, TABS_ITEMS } from '../constants/tabs-and-sidebars';
import { useMediaQuery } from './use-media-query';

export const useActiveTab = () => {
   const pathname = usePathname();
   const isMobile = useMediaQuery('(max-width: 640px)');

   const { currentRoute, startRoute } = useMemo(
      () => ({
         currentRoute: pathname.split('/').pop() ?? '',
         startRoute: pathname.split('/')[1],
      }),
      [pathname]
   );

   const tabs = isMobile ? TABS_ITEMS : SIDEBAR_ITEMS;

   const tabsMap = useMemo(
      () => Object.fromEntries(tabs.map((tab) => [tab.value, tab])),
      [tabs]
   );
   const activeTab =
      startRoute === 'create' && isMobile ? undefined : tabsMap[currentRoute];

   return { activeTab, currentRoute };
};
