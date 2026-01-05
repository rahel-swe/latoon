import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { authClient } from '@/lib/auth-client';
import { Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import AppHeaderRight from './app-header-right';
import AppLogo from './app-logo';
import AppTabs from './app-tabs';
import type { User } from 'better-auth';

export function AppHeader({ user }: { user?: User }) {
  const { pathname } = useLocation();
  const { data } = authClient.useSession();
  const { isMobile } = useSidebar();

  return (
    <>
      <header
        className={
          'sticky top-0 z-40 flex flex-col gap-3  backdrop-blur-2xl transition-[width,height] ease-linear pt-4 border-b py-3'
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

            <Button variant={'outline'} className="rounded-full">
              <span className="text-muted-foreground/90 text-xs hidden lg:block">
                Search
              </span>
              <Search className="text-muted-foreground/90" />
            </Button>
          </div>
          {!user ? (
            <div className="flex items-center gap-2 mr-4">
              <Button asChild variant={'outline'} className="px-5">
                <Link to={'/auth/login'} className="">
                  Login
                </Link>
              </Button>

              <Button asChild variant={'outline'} className="px-4">
                <Link to={'/auth/signup'}>Sign Up</Link>
              </Button>
            </div>
          ) : (
            <AppHeaderRight user={user} />
          )}
        </div>
        {!isMobile && (
          <AppTabs
            pathname={pathname}
            className={`${data?.session ?? 'md:left-45 lg:left-56'}`}
          />
        )}
      </header>
      {isMobile && <AppTabs pathname={pathname} />}
    </>
  );
}
