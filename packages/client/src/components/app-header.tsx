import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { authClient } from '@/lib/auth-client';
import { Link, useLocation } from 'react-router-dom';
import AppHeaderRight from './app-header-right';
import AppLogo from './app-logo';
import AppTabs from './app-tabs';
import Input from './form/input';
import { Search } from 'lucide-react';

export function AppHeader() {
  const { pathname } = useLocation();
  const { data } = authClient.useSession();

  return (
    <header className="flex flex-col gap-3 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) pt-4 border-b py-2 lg:pb-5 overflow-hidden">
      <div className="flex w-full items-center gap-1 justify-between px-4">
        <div className="flex items-center">
          {data?.session ? (
            <SidebarTrigger
              variant={'outline'}
              className="-ml-2 relative size-9 rounded-sm cursor-pointer"
            />
          ) : (
            <AppLogo />
          )}
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-4"
          />

          <Input
            type={'text'}
            placeholder={'Search'}
            className=" w-full text-sm  hidden min-[450px]:block"
          />
          <Search className="min-[450px]:hidden" />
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

      <AppTabs pathname={pathname} />
    </header>
  );
}
