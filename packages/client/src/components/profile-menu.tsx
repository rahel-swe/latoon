'use client';

import { authClient } from '@/src/lib/auth-client';
import {
  LogOut,
  User,
  BookmarkCheck,
  CircleGauge,
  Settings,
  CircleQuestionMark,
} from 'lucide-react';
import { ModeToggle } from './mode-toggle';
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
  { title: 'Your Profile', url: '/users', icon: User },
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
  const { data, isPending } = authClient.useSession();

  if (isPending) return <p>Pending...</p>;

  return (
    <Menubar className="border-none p-0 shadow-none">
      <MenubarMenu>
        <MenubarTrigger
          aria-label="Profile menu"
          className="rounded-sm border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer px-0"
        >
          <UserAvatar className="size-10.5" />
        </MenubarTrigger>

        <MenubarContent className="mr-4 min-w-50">
          <div className="text-sm flex flex-col gap-2 px-2 py-1">
            <ModeToggle className="scale-80 md:scale-90" />
          </div>

          <MenubarSeparator />

          {menuItems.map(({ title, url, icon: Icon }) => (
            <Link
              key={title}
              href={url === '/users' ? url + `/${data?.user.id}` : url}
            >
              <MenubarItem>
                <Icon className="" /> {title}
              </MenubarItem>
            </Link>
          ))}

          <MenubarSeparator />

          <MenubarItem
            onClick={async () => {
              await authClient.signOut();
              router.replace('/sign-in');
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
