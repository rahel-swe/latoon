import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { IconSearch } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import AppLogo from './app-logo';
import AppTabs from './app-tabs';
import Input from './form/input';
import { authClient } from '@/lib/auth-client';

export function AppHeader() {
  const { data } = authClient.useSession();

  return (
    <header className="flex flex-col gap-3 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) pt-4 border-b py-4 overflow-hidden">
      <div className="flex w-full items-center gap-1 justify-between px-4">
        <div className="flex items-center">
          {data?.session ? (
            <SidebarTrigger className="-ml-2 relative " />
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
            className="py-2  w-full text-sm"
            icons={{ leftIcon: IconSearch }}
          />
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
          <h1>User Profile</h1>
        )}
      </div>

      <AppTabs />
    </header>
  );
}
