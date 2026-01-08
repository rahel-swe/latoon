import { authClient } from '@/lib/auth-client';
import type { User as UserType } from 'better-auth';
import { LogOut, Settings2, Share2, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ModeToggle } from './mode-toggle';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from './ui/menubar';
import UserAvatar from './user-avatar';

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
