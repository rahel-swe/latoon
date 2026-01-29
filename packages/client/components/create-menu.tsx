'use client';

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@latoon/ui/components/menubar';
import { PlusCircle, Edit3, Landmark, Notebook } from 'lucide-react';
import Link from 'next/link';

const MENU_ITEMS = [
  {
    href: '/post-composer?mode=new&type=lost',
    icon: Edit3,
    label: 'Post',
  },
  {
    href: '/organization',
    icon: Landmark,
    label: 'Organization',
  },
  {
    href: '/directory',
    icon: Notebook,
    label: 'Directory',
  },
] as const;

export const CreateMenu = () => (
  <Menubar className="border-none shadow-none bg-transparent p-0">
    <MenubarMenu>
      <MenubarTrigger className="app_header-menubar-trigger rounded-full p-[0.45rem]">
        {/* href={`/post?mode=${postComposerMode}&type=${type}${targetPostId ? `&id=${targetPostId}` : ''}`} */}

        <PlusCircle />
      </MenubarTrigger>
      <MenubarContent className="mr-6 mt-3 flex flex-col gap-1 w-min">
        {MENU_ITEMS.map(({ href, icon: Icon, label }) => (
          <Link key={href} href={href} passHref>
            <MenubarItem
              asChild
              className="flex flex-col items-center justify-center border bg-secondary/30"
            >
              <div>
                <Icon className="size-5" />
                <p className="text-[0.8rem]">{label}</p>
              </div>
            </MenubarItem>
          </Link>
        ))}
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
);

export default CreateMenu;
