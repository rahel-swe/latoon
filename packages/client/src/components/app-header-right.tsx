'use client';

import { authClient } from '@/src/lib/auth-client';
import { Button } from '@latoon/ui/components/button';
import { Search, Bell } from 'lucide-react';
import Link from 'next/link';
import ProfileMenu from './profile-menu';
import LocaleSwitcher from './locale-switcher';
import AppHeaderRightSkeleton from './skeletons/app-header-right-skeleton';

const AppHeaderRight = () => {
  const { isPending, data } = authClient.useSession();

  if (isPending) return <AppHeaderRightSkeleton />;

  return (
    <div>
      {!data?.user ? (
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="px-5">
            <Link href="/sign-in">Login</Link>
          </Button>
          <Button asChild variant="outline" className="px-4">
            <Link href="/sign-up">Sign Up</Link>
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-x-2 sm:gap-x-3">
          <LocaleSwitcher className="dark:border-0  sm:flex" />
          <Link href={'/search'} className="sm:hidden">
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
  );
};

export default AppHeaderRight;
