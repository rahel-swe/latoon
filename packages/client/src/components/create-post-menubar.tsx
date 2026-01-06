import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/ui/menubar';
import {
  AlertTriangle,
  CircleQuestionMark,
  Handshake,
  LifeBuoy,
  Megaphone,
  Newspaper,
  PackageCheck,
  PlusCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CreatePostMenubar = () => {
  return (
    <Menubar className="border-none">
      <MenubarMenu>
        <MenubarTrigger className="app_header-menubar-trigger rounded-full p-[0.42rem]">
          <PlusCircle />
        </MenubarTrigger>
        <MenubarContent className="">
          <Link to={'post-creator/lost'} viewTransition>
            <MenubarItem>
              <CircleQuestionMark className="size-5 text-lost" />
              <p className="text-[0.9rem]">Report Lost Item</p>
            </MenubarItem>
          </Link>
          <Link to={'post-creator/found'} viewTransition>
            <MenubarItem>
              <PackageCheck className="size-5 text-found" />
              <p className="text-[0.9rem]">Report Found Item</p>
            </MenubarItem>
          </Link>
          <Link to={'post-creator/notice'} viewTransition>
            <MenubarItem className="">
              <Megaphone className="size-5 text-notice" />
              <p className="text-[0.9rem]">Post Notice</p>
            </MenubarItem>
          </Link>

          <Link to={'post-creator/help_request'} viewTransition>
            <MenubarItem className="">
              <LifeBuoy className="size-5 text-help_request" />
              <p className="text-[0.9rem]">Request Help</p>
            </MenubarItem>
          </Link>

          <Link to={'post-creator/help_offer'} viewTransition>
            <MenubarItem className="">
              <Handshake className="size-5 text-help_offer" />
              <p className="text-[0.9rem]">Offer Help</p>
            </MenubarItem>
          </Link>

          <Link to={'post-creator/emergency'} viewTransition>
            <MenubarItem className="">
              <AlertTriangle className="size-5 text-emergency" />
              <p className="text-[0.9rem]">Report Emergency</p>
            </MenubarItem>
          </Link>

          <Link to={'post-creator/news'} viewTransition>
            <MenubarItem className="">
              <Newspaper className="size-5 text-news" />
              <p className="text-[0.9rem]">Share News</p>
            </MenubarItem>
          </Link>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default CreatePostMenubar;
