'use client';

import { Button } from '@latoon/ui/components/button';
import { Separator } from '@latoon/ui/components/separator';
import { useAppHeaderStore } from '@/store/app-header-store';
import type { User } from 'better-auth';
import { Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppHeaderRight from './app-header-right';
import AppLogo from './app-logo';
import dynamic from 'next/dynamic';

const AppTabs = dynamic(() => import('./app-tabs'), {
  ssr: false,
});

export function AppHeader({ user }: { user?: User }) {
  const pathname = usePathname();
  const { setIsSearchVisible } = useAppHeaderStore();

  console.log(user);

  return (
    <>
      <header className="sticky top-0 z-40 flex flex-col gap-3 backdrop-blur-3xl transition-[width,height] ease-linear py-4 border-b px-3 sm:px-3 bg-background/90">
        <div className="flex w-full items-center gap-1 justify-between">
          <div className="flex items-center">
            {/* Uncomment if you want sidebar trigger */}
            {/* {user && <SidebarTrigger className="cursor-pointer" />} */}
            <AppLogo title="Latoon" showTitle={true} />

            <Separator
              orientation="vertical"
              className="mx-2 data-[orientation=vertical]:h-4"
            />

            <Button
              variant="outline"
              className="bg-secondary/50 shadow-none"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setIsSearchVisible(true);
              }}
            >
              <span className="text-muted-foreground/90 text-xs hidden lg:block">
                Search
              </span>
              <Search className="text-foreground/90 size-4 lg:size-3.5" />
            </Button>
          </div>

          {!user ? (
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" className="px-5">
                <Link href="/sign-in">Login</Link>
              </Button>

              <Button asChild variant="outline" className="px-4">
                <Link href="/sign-up">Sign Up</Link>
              </Button>
            </div>
          ) : (
            <AppHeaderRight />
          )}
        </div>

        <AppTabs
          pathname={pathname}
          className={`${
            !user
              ? 'sm:left-44 lg:left-56 hidden sm:block'
              : 'sm:left-44 lg:left-54 hidden sm:block'
          }`}
        />
      </header>

      <AppTabs pathname={pathname} className="sm:hidden" />
    </>
  );
}
