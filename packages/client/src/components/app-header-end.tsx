'use client';

import { Button } from '@latoon/ui/components/button';
import { Settings } from 'lucide-react';
import Link from 'next/link';
import LocaleSwitcher from './locale-switcher';
import UserAvatar from './user-avatar';
import NotificationsDrawer from './notifications-drawer';
import SearchDrawer from './search-drawer';
import { ModeToggle } from './mode-toggle';

const AppHeaderEnd = () => {
   return (
      <div className="flex items-center gap-x-2 sm:gap-x-0 border backdrop-blur-xl px-3 py-1.5 rounded-4xl bg-input/50 sm:me-18">
         <LocaleSwitcher className="hidden sm:flex me-2 py-5 border-none backdrop-blur-none bg-transparent dark:bg-transparent px-0 hover:dark:bg-transparent" />
         <ModeToggle
            className="hidden sm:flex me-3"
            labelClassName="px-0 py-0.5 text-xs border-none hover:bg-transparent"
            iconSize={22}
         />
         <Link href={'/settings'} className="hidden sm:block">
            <Button
               variant={'ghost'}
               size="icon-lg"
               className="dark:hover:bg-secondary/0 hover:bg-secondary/0 text-muted-foreground"
            >
               <Settings className="size-6" />
            </Button>
         </Link>
         <SearchDrawer />
         <NotificationsDrawer />
         <UserAvatar className="scale-125 ltr:translate-x-1.5 rtl:-translate-x-1.5 rounded-full" />
      </div>
   );
};

export default AppHeaderEnd;
