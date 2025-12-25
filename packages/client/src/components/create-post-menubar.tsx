import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
} from '@/components/ui/menubar';
import { PlusCircle, SearchSlash, SearchAlert } from 'lucide-react';
import { Button } from './ui/button';

const CreatePostMenubar = () => {
  return (
    <Menubar className="border-none shadow-none">
      <MenubarMenu>
        <MenubarTrigger className="rounded-full border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer">
          <Button
            size={'icon-sm'}
            variant={'outline'}
            className=" cursor-pointer"
          >
            <PlusCircle />
          </Button>
        </MenubarTrigger>
        <MenubarContent className="">
          <MenubarItem className="">
            <SearchSlash className="size-5 text-lost" />
            <p className="">Post Lost Item</p>
          </MenubarItem>
          <MenubarItem className="">
            <SearchAlert className="size-5 text-found" />
            <p className="">Post Found Item</p>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default CreatePostMenubar;
