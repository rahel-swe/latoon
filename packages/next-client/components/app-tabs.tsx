'use client';

import Link from 'next/link';
import { Tabs, TabsList, TabsTrigger } from '@latoon/ui/components/tabs';
import { cn } from '@latoon/ui/lib/utils';
import { TABS_ITEMS } from '@/constants/tabs-and-sidebar';

const AppTabs = ({
  pathname,
  className,
}: {
  pathname: string;
  className?: string;
}) => {
  const activeTab =
    TABS_ITEMS.find((tab) => pathname.split('/').pop() === tab.value)?.value ??
    '';

  return (
    <Tabs
      className={cn(
        'fixed bottom-0 z-30 sm:absolute sm:top-2 w-full sm:w-auto pointer-events-none',
        className,
      )}
      value={activeTab}
    >
      <TabsList className="mx-auto max-w-dvw w-full flex border-t border-border py-7 sm:border-none md:px-0 backdrop-blur-3xl sm:bg-transparent sm:backdrop-blur-none bg-background/90 pointer-events-auto rounded-none rounded-t-lg">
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
          >
            <Link
              href={to}
              className="group flex flex-col items-center gap-0.5 text-center"
            >
              <Icon
                className="size-5
              group-data-[state=active]:fill-black 
              group-data-[state=active]:stroke-black 
              dark:group-data-[state=active]:fill-white 
              dark:group-data-[state=active]:stroke-white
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
