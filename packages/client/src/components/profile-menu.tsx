import { authClient } from '@/lib/auth-client';

import { LogOut, Settings2, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ModeToggle } from './mode-toggle';
import AccountProfile from './settings/account-profile';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from './ui/menubar';
import UserAvatar from './user-avatar';

export const ProfileMenu = () => {
  const navigate = useNavigate();

  return (
    <Menubar className="border-none shadow-none">
      <MenubarMenu>
        <MenubarTrigger
          aria-label="Profile menu"
          className="rounded-full border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer"
        >
          <UserAvatar />
        </MenubarTrigger>
        <MenubarContent className="mr-4 mt-1">
          <div className=" text-sm flex flex-col">
            <AccountProfile className="scale-90" />
            <ModeToggle className="scale-80 md:scale-90" />
          </div>
          <MenubarSeparator />
          <Link to={'/profile'} viewTransition>
            <MenubarItem>
              <User /> View Profile
            </MenubarItem>
          </Link>
          <Link to={'/settings/user-account'} viewTransition>
            <MenubarItem>
              <Settings2 /> Account
            </MenubarItem>
          </Link>

          <MenubarSeparator />
          <MenubarItem
            onClick={async () => {
              await authClient.signOut();
              navigate('/auth/login');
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
