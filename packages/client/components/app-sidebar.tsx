'use client';

import Link from 'next/link';
import { Tabs, TabsList, TabsTrigger } from '@latoon/ui/components/tabs';
import { cn } from '@latoon/ui/lib/utils';
import { TABS_ITEMS } from '@/constants/tabs-and-sidebar';
import { usePathname } from 'next/navigation';

export function AppSidebar() {
  const pathname = usePathname();

  const activeTab =
    TABS_ITEMS.find((tab) => pathname.split('/').pop() === tab.value)?.value ??
    '';

  return (
    <Tabs
      className={cn(
        'hidden sm:block sm:w-auto sm:sticky max-h-screen top-17.5 sm:h-[calc(100vh-4.5rem)]',
      )}
      value={activeTab}
      orientation="vertical"
    >
      <TabsList variant={'line'} className="flex items-center justify-start">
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
              className="group flex flex-col items-center gap-0.5 text-center mx-auto"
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
                className="text-[0.57rem] 
              font-medium"
              >
                {label}
              </span>
            </Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
