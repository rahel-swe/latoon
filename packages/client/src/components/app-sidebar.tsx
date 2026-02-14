'use client';

import { Tabs, TabsList, TabsTrigger } from '@latoon/ui/components/tabs';
import { cn } from '@latoon/ui/lib/utils';
import { SIDEBAR_ITEMS } from '@/src/constants/tabs-sidebar';
import { usePathname } from 'next/navigation';
import CreateOverlay from './create-overlay';
import { Button } from '@latoon/ui/components/button';
import { Plus } from 'lucide-react';
import { useMediaQuery } from '@/src/hooks/use-media-query';
import { Link } from '../i18n/navigation';
import { useTranslations } from 'next-intl';

const AppSidebar = () => {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const isDesktop = useMediaQuery('(min-width: 640px)');

  const activeTab =
    SIDEBAR_ITEMS.find((tab) => pathname.split('/').pop() === tab.value)
      ?.value ?? '';

  if (!isDesktop)
    return (
      <CreateOverlay
        triggerSlot={
          <Button
            size="icon-lg"
            className="fixed bottom-22 right-6 z-40 rounded-sm"
          >
            <Plus className="size-6" />
          </Button>
        }
      />
    );
  else
    return (
      <Tabs
        className={cn(
          'sm:w-auto sm:sticky max-h-screen top-18 sm:h-[calc(100vh-4.5rem)]',
        )}
        value={activeTab}
        orientation="vertical"
      >
        <TabsList
          variant={'line'}
          className="flex items-center justify-start mt-3 gap-4"
        >
          <CreateOverlay
            triggerSlot={
              <Button size="icon" className="rounded-sm">
                <Plus className="size-4.5" />
              </Button>
            }
          />
          {SIDEBAR_ITEMS.map(({ value, to, icon: Icon }) => (
            <TabsTrigger key={value} value={value} className="group px-4">
              <Link
                href={to}
                className="group flex flex-col items-center gap-0.5 text-center mx-auto"
              >
                <Icon className="size-6" />
                <span
                  className="text-[0.7rem] 
                font-medium text-wrap"
                >
                  {t(value)}
                </span>
              </Link>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    );
};

export default AppSidebar;
