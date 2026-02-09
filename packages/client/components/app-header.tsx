import { Button } from '@latoon/ui/components/button';
import type { User } from 'better-auth';
import Link from 'next/link';
import AppLogo from './app-logo';
import SearchInput from './form/search-input';
import NotificationMenu from './notification-menu';
import ProfileMenu from './profile-menu';
import { MenubarTrigger } from '@latoon/ui/components/menubar';
import { Search } from 'lucide-react';

export function AppHeader({ user }: { user?: User }) {
  return (
    <header className="sticky top-0 z-40 flex flex-col gap-3 backdrop-blur-2xl transition-[width,height] ease-linear h-18 border-b px-3 md:pl-6 bg-background/70 items-center justify-center w-full">
      <div className="flex items-center justify-between w-full gap-2">
        <div className="shrink-0">
          <AppLogo title="Latoon" />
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
              <NotificationMenu icon={Search} />

              <NotificationMenu />
              <ProfileMenu />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
