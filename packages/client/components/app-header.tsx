import { Button } from '@latoon/ui/components/button';
import type { User } from 'better-auth';
import Link from 'next/link';
import AppLogo from './app-logo';
import SearchInput from './form/search-input';
import ProfileMenu from './profile-menu';
import { Search, Bell } from 'lucide-react';

export function AppHeader({ user }: { user?: User }) {
  return (
    <header className="sticky top-0 z-40 flex flex-col gap-3 backdrop-blur-2xl transition-[width,height] ease-linear h-18 border-b px-3 md:pl-6 bg-background/70 items-center justify-center w-full">
      <div className="flex items-center justify-between w-full gap-2">
        <div className="flex items-center gap-x-2 sm:gap-x-4">
          <AppLogo title="Latoon" />
          <SearchInput className="hidden sm:block" />
        </div>

        <div className="shrink-0">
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
            <div className="flex items-center gap-2 px-2">
              <Link href={'/search'}>
                <Button variant={'secondary'} size="icon-lg">
                  <Search className="size-4.5" />
                </Button>
              </Link>

              <Link href={'/notifications'}>
                <Button variant={'secondary'} size="icon-lg">
                  <Bell className="size-4.5" />
                </Button>
              </Link>
              <ProfileMenu />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
