import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
} from '@/components/ui/menubar';
import { User, Settings2, Share2, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { MenubarShortcut } from './ui/menubar';
import UserAvatar from './user-avatar';
import type { User as UserType } from 'better-auth';
import { authClient } from '@/lib/auth-client';

const AppHeaderRight = ({ user }: { user: UserType }) => {
  const navigate = useNavigate();

  return (
    <Menubar className="border-none">
      <MenubarMenu>
        <MenubarTrigger className="rounded-full border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer">
          <UserAvatar user={user} />
        </MenubarTrigger>
        <MenubarContent className="mr-4">
          <div className="ml-2 p-2 text-sm">
            <h3 className="font-semibold">{user.name}</h3>
            <h4 className="">{user.email}</h4>
          </div>
          <MenubarSeparator />
          <Link to={'/profile'}>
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

export default AppHeaderRight;
