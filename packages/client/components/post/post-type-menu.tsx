'use client';

import { usePostComposerParams } from '@/hooks/use-post-composer-params';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@latoon/ui/components/menubar';
import {
  AlertTriangle,
  CircleQuestionMark,
  Handshake,
  LifeBuoy,
  Megaphone,
  Newspaper,
  PackageCheck,
} from 'lucide-react';

const POST_TYPE_ITEMS = [
  {
    type: 'lost',
    label: 'Report Lost Item',
    icon: CircleQuestionMark,
    colorClass: 'text-lost',
  },
  {
    type: 'found',
    label: 'Report Found Item',
    icon: PackageCheck,
    colorClass: 'text-found',
  },
  {
    type: 'notice',
    label: 'Post Notice',
    icon: Megaphone,
    colorClass: 'text-notice',
  },
  {
    type: 'help_request',
    label: 'Request Help',
    icon: LifeBuoy,
    colorClass: 'text-help_request',
  },
  {
    type: 'help_offer',
    label: 'Offer Help',
    icon: Handshake,
    colorClass: 'text-help_offer',
  },
  {
    type: 'emergency',
    label: 'Report Emergency',
    icon: AlertTriangle,
    colorClass: 'text-emergency',
  },
  {
    type: 'news',
    label: 'Share News',
    icon: Newspaper,
    colorClass: 'text-news',
  },
] as const;

interface PostTypeMenuProps {
  menuTrigger: React.ReactNode;
}

export const PostTypeMenu = ({ menuTrigger }: PostTypeMenuProps) => {
  const [{ id, mode, type }, setParams] = usePostComposerParams();

  return (
    <Menubar className="border-none">
      <MenubarMenu>
        <MenubarTrigger
          className="focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer
           border border-border/70 bg-accent/40 hover:bg-accent/70 hover:text-accent-foreground
           dark:bg-input/30 dark:border-input dark:hover:bg-input/50 rounded-full p-[0.42rem]"
        >
          {menuTrigger}
        </MenubarTrigger>
        <MenubarContent>
          {POST_TYPE_ITEMS.map(({ type, label, icon: Icon, colorClass }) => (
            <MenubarItem
              key={type}
              onClick={() => {
                console.log(mode);
                setParams({
                  type,
                });
              }}
              asChild
            >
              <div className="flex items-center gap-2">
                <Icon className={`size-4.5 ${colorClass}`} />
                <p className="text-[0.8rem]">{label}</p>
              </div>
            </MenubarItem>
          ))}
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default PostTypeMenu;
