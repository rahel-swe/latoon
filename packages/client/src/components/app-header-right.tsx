import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from '@/components/ui/menubar';
import { authClient } from '@/lib/auth-client';
import type { User as UserType } from 'better-auth';
import {
  LogOut,
  MessageCircleMore,
  PlusCircle,
  Settings2,
  Share2,
  User,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ModeToggle } from './mode-toggle';
import { Button } from './ui/button';
import { MenubarShortcut } from './ui/menubar';
import UserAvatar from './user-avatar';
import NotificationMenubar from './notification-menubar';

const AppHeaderRight = ({ user }: { user: UserType }) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center">
      <div className="flex items-center">
        <Button
          size={'icon-sm'}
          variant={'outline'}
          className=" cursor-pointer"
        >
          <PlusCircle />
        </Button>
        <Button variant={'outline'} size={'icon-sm'} className="ml-2">
          <MessageCircleMore />
        </Button>

        <NotificationMenubar />
      </div>
      <Menubar className="border-none shadow-none">
        <MenubarMenu>
          <MenubarTrigger className="rounded-full border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer">
            <UserAvatar user={user} className="" />
          </MenubarTrigger>
          <MenubarContent className="mr-4">
            <div className=" text-sm flex gap-4 items-center pr-2">
              <div className="p-2">
                <h3 className="font-semibold">{user.name}</h3>
                <h4 className="opacity-80">{user.email}</h4>
              </div>
              <ModeToggle />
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
    </div>
  );
};

export default AppHeaderRight;
