import NotificationMenu from './notification-menu';
import ProfileMenu from './profile-menu';
import { Newspaper, PlusCircle } from 'lucide-react';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from './ui/menubar';
import { Link } from 'react-router-dom';

const AppHeaderRight = () => {
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-2 items-center">
        <Menubar className="border-none">
          <MenubarMenu>
            <MenubarTrigger className="app_header-menubar-trigger  rounded-full p-[0.41rem]">
              <PlusCircle className="" />
            </MenubarTrigger>
            <MenubarContent className="mr-6 mt-3">
              <Link to={`/post/new/lost`} viewTransition>
                <MenubarItem>
                  <Newspaper className={`size-4.5`} />
                  <p className="text-[0.8rem]">Create Post</p>
                </MenubarItem>
              </Link>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <NotificationMenu />
      </div>
      <ProfileMenu />
    </div>
  );
};

export default AppHeaderRight;
