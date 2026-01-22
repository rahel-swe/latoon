import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from './ui/menubar';
import { PlusCircle, Edit3, Landmark, Notebook } from 'lucide-react';

import { Link } from 'react-router-dom';

const CreateMenu = () => {
  return (
    <Menubar className="border-none">
      <MenubarMenu>
        <MenubarTrigger className="app_header-menubar-trigger rounded-full p-[0.41rem]">
          <PlusCircle />
        </MenubarTrigger>
        <MenubarContent className="mr-6 mt-3 flex flex-col gap-1">
          <Link to={`/post/new/lost`} viewTransition>
            <MenubarItem className="flex flex-col items-center justify-center border bg-secondary/30">
              <Edit3 className="size-5" />
              <p className="text-[0.8rem]">Post</p>
            </MenubarItem>
          </Link>

          <MenubarItem className="flex flex-col items-center justify-center border bg-secondary/30">
            <Landmark className="size-5" />
            <p className="text-[0.8rem]">Organization</p>
          </MenubarItem>

          <MenubarItem className="flex flex-col items-center justify-center border bg-secondary/30">
            <Notebook className="size-5" />
            <p className="text-[0.8rem]">Directory</p>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default CreateMenu;
