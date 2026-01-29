import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@latoon/ui/components/menubar';
import { PlusCircle, Edit3, Landmark, Notebook } from 'lucide-react';
import Link from 'next/link';

const CreateMenu = () => {
  return (
    <Menubar className="border-none shadow-none bg-transparent p-0">
      <MenubarMenu>
        <MenubarTrigger className="app_header-menubar-trigger rounded-full p-[0.45rem]">
          <PlusCircle />
        </MenubarTrigger>
        <MenubarContent className="mr-6 mt-2 flex flex-col gap-1">
          <Link href={`/post/new/lost`}>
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
