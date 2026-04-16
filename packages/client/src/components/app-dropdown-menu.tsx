'use client';

import { authClient } from '@/src/lib/auth-client';
import { Button } from '@latoon/ui/components/button';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from '@latoon/ui/components/dropdown-menu';
import { MenubarSeparator } from '@latoon/ui/components/menubar';
import { cn } from '@latoon/ui/lib/utils';
import {
   BookmarkCheck,
   ChartNoAxesGantt,
   CircleGauge,
   CircleQuestionMark,
   Settings,
   User,
   UserCog,
} from 'lucide-react';
import Link from 'next/link';
import AppMenuThemeItem from './app-menu-theme-item';
import { useState } from 'react';
import AppMenuLanguageSwitcherItem from './app-menu-language-switcher-item';
import { useTranslations } from 'next-intl';
import SignOutButton from './sign-out-button';

const APP_MENU_ITEMS = [
   { value: 'profile', url: '/users', icon: User },
   { value: 'admin', url: '/admin', icon: UserCog },
   { value: 'saved-items', url: '/saved-items', icon: BookmarkCheck },
   { value: 'dashboard', url: '/dashboard', icon: CircleGauge },
   { value: 'settings', url: '/settings', icon: Settings },
   {
      value: 'help-support',
      url: '/help-support',
      icon: CircleQuestionMark,
   },
] as const;

const AppDropdownMenu = ({ className }: { className?: string }) => {
   const [open, setOpen] = useState(false);
   const tNavigation = useTranslations('Navigation');
   const { data, isPending } = authClient.useSession();
   const tAuth = useTranslations('Auth');

   if (isPending) return <p>Pending...</p>;

   return (
      <DropdownMenu open={open} onOpenChange={(o) => setOpen(o)}>
         <DropdownMenuTrigger aria-label="Profile menu" asChild>
            <Button
               variant={'outline'}
               size={'icon-lg'}
               className={cn('cursor-pointer rounded-full size-12', className)}
            >
               <ChartNoAxesGantt
                  strokeWidth={3}
                  className={cn(
                     'size-5 rtl:scale-x-[-1]',
                     open ? 'rotate-y-180' : 'rotate-y-0'
                  )}
               />
            </Button>
         </DropdownMenuTrigger>

         <DropdownMenuContent className="ms-4.5 min-w-44">
            <AppMenuLanguageSwitcherItem />
            <MenubarSeparator />

            <AppMenuThemeItem />
            <MenubarSeparator />

            {APP_MENU_ITEMS.map(({ value, url, icon: Icon }) => (
               <Link
                  key={value}
                  href={url === '/users' ? url + `/${data?.user.id}` : url}
               >
                  <DropdownMenuItem className="text-sm py-2 rounded-xl">
                     <Icon className="size-5.5" /> {tNavigation(value)}
                  </DropdownMenuItem>
               </Link>
            ))}

            <DropdownMenuSeparator />

            <SignOutButton title={tAuth('signOut')} />
         </DropdownMenuContent>
      </DropdownMenu>
   );
};

export default AppDropdownMenu;
