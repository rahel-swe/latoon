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
import { Button } from './ui/button';

const CreatePostMenubar = () => {
  return (
    <Menubar className="border-none">
      <MenubarMenu>
        <MenubarTrigger className=" border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer">
          <Button
            size={'icon-sm'}
            variant={'outline'}
            className=" cursor-pointer"
          >
            <PlusCircle />
          </Button>
        </MenubarTrigger>
        <MenubarContent className="">
          <Link to={'post-creator/lost'}>
            <MenubarItem>
              <CircleQuestionMark className="size-5 text-lost" />
              <p className="text-[0.9rem]">Report Lost Item</p>
            </MenubarItem>
          </Link>
          <Link to={'post-creator/found'}>
            <MenubarItem>
              <PackageCheck className="size-5 text-found" />
              <p className="text-[0.9rem]">Report Found Item</p>
            </MenubarItem>
          </Link>
          <Link to={'post-creator/notice'}>
            <MenubarItem className="">
              <Megaphone className="size-5 text-notice" />
              <p className="text-[0.9rem]">Post Notice</p>
            </MenubarItem>
          </Link>

          <Link to={'post-creator/help_request'}>
            <MenubarItem className="">
              <LifeBuoy className="size-5 text-help_request" />
              <p className="text-[0.9rem]">Request Help</p>
            </MenubarItem>
          </Link>

          <Link to={'post-creator/help_offer'}>
            <MenubarItem className="">
              <Handshake className="size-5 text-help_offer" />
              <p className="text-[0.9rem]">Offer Help</p>
            </MenubarItem>
          </Link>

          <Link to={'post-creator/emergency'}>
            <MenubarItem className="">
              <AlertTriangle className="size-5 text-emergency" />
              <p className="text-[0.9rem]">Report Emergency</p>
            </MenubarItem>
          </Link>

          <Link to={'post-creator/news'}>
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
