'use client';

import Link from 'next/link';
import { Tabs, TabsList, TabsTrigger } from '@latoon/ui/components/tabs';
import { cn } from '@latoon/ui/lib/utils';
import { TABS_ITEMS } from '@/constants/tabs-sidebar';
import { useMemo } from 'react';

const AppTabs = ({
  pathname,
  className,
}: {
  pathname: string;
  className?: string;
}) => {
  const currentRoute = useMemo(
    () => pathname.split('/').pop() ?? '',
    [pathname],
  );
  const tabsMap = useMemo(
    () => Object.fromEntries(TABS_ITEMS.map((tab) => [tab.value, tab])),
    [],
  );

  const activeTab = tabsMap[currentRoute] || '';
  if (!activeTab) return null;

  return (
    <Tabs
      className={cn('fixed bottom-0 z-30 sm:hidden w-full', className)}
      value={activeTab.value}
    >
      <TabsList className="mx-auto w-full flex border-t border-border py-8 backdrop-blur-xl sm:bg-transparent sm:backdrop-blur-none bg-background/50 pointer-events-auto rounded-none rounded-t-lg sm:flex-col">
        {TABS_ITEMS.map(({ value, to, icon: Icon, label }) => (
          <TabsTrigger
            key={value}
            value={value}
            className="group px-4 py-4.5
          data-[state=active]:shadow-2xl 
          dark:data-[state=active]:bg-secondary/0 
          data-[state=active]:bg-secondary/0 
          dark:text-foreground 
          data-[state=active]:border-none
          group-data-[variant=default]/tabs-list:data-[state=active]:shadow-none
          "
            asChild
          >
            <Link
              href={to}
              prefetch={false}
              className="group flex flex-col items-center gap-0.5 text-center"
            >
              <Icon
                className="size-5
              
            "
              />
              <span
                className="hidden sm:block 
              group-data-[state=active]:block 
              text-[0.57rem] 
              group-data-[state=active]:sm:border-b border-border"
              >
                {label}
              </span>
            </Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};

export default AppTabs;
