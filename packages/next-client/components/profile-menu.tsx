'use client';

import { authClient } from '@/lib/auth-client';
import {
  LogOut,
  User,
  BookmarkCheck,
  CircleGauge,
  Settings,
  CircleQuestionMark,
} from 'lucide-react';
import { ModeToggle } from './mode-toggle';
import AccountProfile from './settings/account-profile';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from '@latoon/ui/components/menubar';
import UserAvatar from './user-avatar';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const menuItems = [
  { title: 'View Profile', url: '/profile', icon: User },
  { title: 'Saved', url: '/saved-items', icon: BookmarkCheck },
  { title: 'Dashboard', url: '/dashboard', icon: CircleGauge },
  { title: 'Settings', url: '/settings', icon: Settings },
  {
    title: ' Help & Support',
    url: '/get-help',
    icon: CircleQuestionMark,
  },
];

export const ProfileMenu = () => {
  const router = useRouter();

  return (
    <Menubar className="border-none p-0 shadow-none">
      <MenubarMenu>
        <MenubarTrigger
          aria-label="Profile menu"
          className="rounded-full border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer px-0"
        >
          <UserAvatar />
        </MenubarTrigger>

        <MenubarContent className="mr-4 mt-1 min-w-50">
          <div className="text-sm flex flex-col gap-2 px-2 py-1">
            <AccountProfile className="scale-90" />
            <ModeToggle className="scale-80 md:scale-90" />
          </div>

          <MenubarSeparator />

          {menuItems.map(({ title, url, icon: Icon }) => (
            <Link key={title} href={url}>
              <MenubarItem>
                <Icon className="" /> {title}
              </MenubarItem>
            </Link>
          ))}

          <MenubarSeparator />

          <MenubarItem
            onClick={async () => {
              await authClient.signOut();
              router.replace('/auth/login');
            }}
          >
            <LogOut /> Sign Out
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default ProfileMenu;
