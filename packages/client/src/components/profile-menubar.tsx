import React from 'react';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from './ui/menubar';
import { Link, useNavigate } from 'react-router-dom';
import { authClient } from '@/lib/auth-client';
import { Settings2, Share2, LogOut, User } from 'lucide-react';
import { ModeToggle } from './mode-toggle';
import UserAvatar from './user-avatar';
import type { User as UserType } from 'better-auth';

const ProfileMenubar = ({ user }: { user: UserType }) => {
  const navigate = useNavigate();

  return (
    <Menubar className="border-none shadow-none">
      <MenubarMenu>
        <MenubarTrigger className="rounded-full border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer">
          <UserAvatar />
        </MenubarTrigger>
        <MenubarContent className="mr-4 -mt-1.5">
          <div className=" text-sm flex gap-4 items-center pr-2">
            <div className="p-2">
              <h3 className="font-semibold">{user.name}</h3>
              <h4 className="opacity-80 text-sm">{user.email}</h4>
            </div>
            <ModeToggle />
          </div>
          <MenubarSeparator />
          <Link to={'/profile'} viewTransition>
            <MenubarItem>
              <User /> My Profile <MenubarShortcut>⌘T</MenubarShortcut>
            </MenubarItem>
          </Link>
          <MenubarItem>
            <Settings2 /> Settings
          </MenubarItem>

          <MenubarSeparator />
          <MenubarItem>
            <Share2 /> Share
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem
            onClick={() => {
              authClient.signOut();
              navigate('/auth/login');
            }}
          >
            <LogOut /> Log Out
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default ProfileMenubar;
