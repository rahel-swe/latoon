import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { authClient } from '@/lib/auth-client';
import { Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import AppHeaderRight from './app-header-right';
import AppLogo from './app-logo';
import AppTabs from './app-tabs';

export function AppHeader() {
  const { pathname } = useLocation();
  const { data } = authClient.useSession();
  const { open, isMobile } = useSidebar();

  console.log(open, isMobile);

  return (
    <>
      <header
        className={
          'sticky top-0 z-40 flex flex-col gap-3 backdrop-blur-sm xl:backdrop-blur transition-[width,height] ease-linear pt-4 border-b py-3'
        }
      >
        <div className="flex w-full items-center gap-1 justify-between pl-4">
          <div className="flex items-center">
            {data?.session ? (
              <SidebarTrigger className="cursor-pointer" />
            ) : (
              <AppLogo />
            )}
            <Separator
              orientation="vertical"
              className="mx-2 data-[orientation=vertical]:h-4"
            />

            <Button variant={'outline'} className="rounded-full">
              <span className="text-muted-foreground text-xs hidden lg:block">
                Search
              </span>
              <Search className="" />
            </Button>
          </div>
          {!data?.session ? (
            <div className="flex items-center gap-2">
              <Button asChild className="px-4.5">
                <Link to={'/auth/login'} className="">
                  Login
                </Link>
              </Button>

              <Button asChild variant={'outline'} className=" px-4.5">
                <Link to={'/auth/signup'} className="">
                  Sign Up
                </Link>
              </Button>
            </div>
          ) : (
            <AppHeaderRight user={data.user} />
          )}
        </div>
        {!isMobile && <AppTabs pathname={pathname} />}
      </header>
      {isMobile && <AppTabs pathname={pathname} />}
    </>
  );
}
