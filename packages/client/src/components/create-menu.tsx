import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from './ui/menubar';
import { PlusCircle, FileText, Building, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const CreateMenu = () => {
  return (
    <Menubar className="border-none">
      <MenubarMenu>
        <MenubarTrigger className="app_header-menubar-trigger rounded-full p-[0.41rem]">
          <PlusCircle />
        </MenubarTrigger>
        <MenubarContent className="mr-6 mt-3">
          <Link to={`/post/new/lost`} viewTransition>
            <MenubarItem>
              <FileText className="size-5" />
              <p className="text-[0.8rem]">Create Post</p>
            </MenubarItem>
          </Link>

          <MenubarItem>
            <Building className="size-5" />
            <p className="text-[0.8rem]">Create Organization</p>
          </MenubarItem>

          <MenubarItem>
            <BookOpen className="size-5" />
            <p className="text-[0.8rem]">Add to Directory</p>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default CreateMenu;
