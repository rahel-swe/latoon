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
import { Link, useParams } from 'react-router-dom';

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
];

const PostTypeMenu = () => {
  const { mode, id } = useParams<{ mode: 'new' | 'edit'; id: string }>();
  const postComposerMode = mode || 'new';
  const targetPostId = postComposerMode === 'edit' && id ? `/${id}` : '';

  return (
    <Menubar className="border-none">
      <MenubarMenu>
        <MenubarTrigger className="app_header-menubar-trigger rounded-full p-[0.42rem]">
          <PlusCircle />
        </MenubarTrigger>

        <MenubarContent className="mr-6 mt-3">
          {POST_TYPE_ITEMS.map(({ type, label, icon: Icon, colorClass }) => (
            <Link
              key={type}
              to={`post/${postComposerMode}/${type}${targetPostId}`}
              viewTransition
            >
              <MenubarItem>
                <Icon className={`size-4.5 ${colorClass}`} />
                <p className="text-[0.8rem]">{label}</p>
              </MenubarItem>
            </Link>
          ))}
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default PostTypeMenu;
