import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAppHeaderStore } from '@/store/app-header-store';
import type { User } from 'better-auth';
import { Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import AppHeaderRight from './app-header-right';
import AppLogo from './app-logo';
import AppTabs from './app-tabs';

export function AppHeader({ user }: { user?: User }) {
  const { pathname } = useLocation();
  const { setIsSearchVisible } = useAppHeaderStore();

  return (
    <>
      <header
        className={
          'sticky top-1 z-40 flex flex-col gap-3 backdrop-blur-3xl transition-[width,height] ease-linear py-3 rounded-lg border px-2 bg-background/70 mx-1.5'
        }
      >
        <div className="flex w-full items-center gap-1 justify-between">
          <div className="flex items-center ml-2">
            {/* If you need sideba consider to uncomment this triger  */}
            {/* {user ? (
              <SidebarTrigger className="cursor-pointer" />
            ) : ( */}
            <AppLogo title="Latoon" showTitle={true} />
            {/* // )} */}
            <Separator
              orientation="vertical"
              className="mx-2 data-[orientation=vertical]:h-4"
            />

            <Button
              variant={'outline'}
              className=""
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                });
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
            <div className="flex items-center gap-2 mr-4">
              <Button asChild variant={'outline'} className="px-5">
                <Link to={'/auth/login'} viewTransition>
                  Login
                </Link>
              </Button>

              <Button asChild variant={'outline'} className="px-4">
                <Link to={'/auth/signup'} viewTransition>
                  Sign Up
                </Link>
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
