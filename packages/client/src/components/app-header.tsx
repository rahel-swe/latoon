import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import type { User } from 'better-auth';
import { Search } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AppHeaderRight from './app-header-right';
import AppLogo from './app-logo';
import AppTabs from './app-tabs';
import { useAppHeaderStore } from '@/store/app-header-store';

export function AppHeader({ user }: { user?: User }) {
  const { pathname } = useLocation();
  const { isMobile } = useSidebar();
  const { setIsSearchVisible } = useAppHeaderStore();
  const navigate = useNavigate();

  return (
    <>
      <header
        className={
          'sticky top-0 z-40 flex flex-col gap-3 backdrop-blur-2xl transition-[width,height] ease-linear py-2 md:rounded-xl border-b pr-1 bg-background/30'
        }
      >
        <div className="flex w-full items-center gap-1 justify-between pl-4">
          <div className="flex items-center">
            {user ? (
              <SidebarTrigger className="cursor-pointer" />
            ) : (
              <AppLogo title="Latoon" />
            )}
            <Separator
              orientation="vertical"
              className="mx-2 data-[orientation=vertical]:h-4"
            />

            <Button
              variant={'outline'}
              className="py-4.5"
              onClick={() => {
                navigate('/home');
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
        {!isMobile && (
          <AppTabs
            pathname={pathname}
            className={`${!user ? 'md:left-45 lg:left-62' : 'lg:left-46'}`}
          />
        )}
      </header>
      {isMobile && <AppTabs pathname={pathname} />}
    </>
  );
}
