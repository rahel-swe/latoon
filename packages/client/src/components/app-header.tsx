import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Link } from 'react-router-dom';
import AppLogo from './app-logo';

export function AppHeader() {
  const user = false;

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 py-2.5">
        {!user ? <SidebarTrigger className="-ml-2" /> : <AppLogo />}
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium">Public Directory</h1>
        {/* <ModeToggle /> */}
        <div className="ml-auto flex items-center gap-2">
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
      </div>
    </header>
  );
}
