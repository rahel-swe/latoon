'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { TABS_ITEMS } from '@/src/constants/tabs-sidebar';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';

const AppTabs = ({ className }: { className?: string }) => {
  const pathname = usePathname();
  const t = useTranslations('Navigation');
  const currentRoute = useMemo(
    () => pathname.split('/').pop() ?? '',
    [pathname],
  );

  const tabsMap = useMemo(
    () => Object.fromEntries(TABS_ITEMS.map((tab) => [tab.value, tab])),
    [],
  );

  const activeTab = tabsMap[currentRoute];
  if (!activeTab) return null;

  return (
    <nav
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 sm:hidden',
        'border-t border-border/60 bg-background/90 backdrop-blur-lg',
        'pb-[calc(env(safe-area-inset-bottom,0)+0.25rem)] pt-1.5 rounded-t-4xl',
        className,
      )}
      aria-label="Main navigation"
    >
      <ul className="mx-auto flex items-stretch justify-between px-2">
        {TABS_ITEMS.map(({ value, to, icon: Icon }) => {
          const isActive = activeTab.value === value;

          return (
            <li key={value} className="flex-1">
              <Link
                href={to}
                prefetch={false}
                className={cn(
                  'group flex h-14 flex-col items-center justify-center',
                  'text-[0.7rem] font-medium tracking-[0.02em]',
                  isActive ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <div className="flex flex-col items-center justify-center gap-1">
                  <Icon
                    className={cn(
                      'h-6 w-6',
                      isActive ? 'text-primary' : 'text-muted-foreground',
                    )}
                  />
                  <span>{t(value)}</span>
                  <span
                    className={cn(
                      'mt-0.5 h-1 w-4 rounded-full transition-colors duration-150',
                      isActive ? 'bg-primary' : 'bg-transparent',
                    )}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default AppTabs;
