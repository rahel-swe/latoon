'use client';

import { authClient } from '@/src/lib/auth-client';
import type {
  Location,
  PostStatus,
  PostType,
} from '@contracts/shared/types/post-types';
import type { AppFile } from '@contracts/shared/types/file-types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@latoon/ui/components/dropdown-menu';
import { toast } from '@latoon/ui/components/sonner';
import { Flag, MoreVertical } from 'lucide-react';
import { useTranslations } from 'next-intl';
import PostMenuDeleteItem from './post-menu-delete-item';
import PostMenuEditItem from './post-menu-edit-item';
import PostMenuLocationItem from './post-menu-location-item';
import PostMenuMarkItem from './post-menu-mark-item';

type PostDropdownMenuProps = {
  media?: AppFile[];
  authorId: string;
  postId: string;
  postType: PostType;
  currentStatus: PostStatus;
  location?: Location;
};

const PostMenuDropdown = ({
  authorId,
  postId,
  media,
  currentStatus,
  postType,
  location,
}: PostDropdownMenuProps) => {
  const { data, isPending } = authClient.useSession();
  const t = useTranslations('Common.toast');

  if (isPending) return;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="mx-2 focus-visible:border-none cursor-pointer">
        <MoreVertical className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="mr-6 sm:mr-12 lg:mr-20">
        {data?.user.id !== authorId && (
          <DropdownMenuItem onClick={() => toast.info(t('comingSoon'))}>
            <Flag /> Report
          </DropdownMenuItem>
        )}

        {data?.user.id === authorId && (
          <div>
            <PostMenuMarkItem postId={postId} currentStatus={currentStatus} />
            <PostMenuEditItem postType={postType} postId={postId} />
            <PostMenuDeleteItem postId={postId} media={media} />
          </div>
        )}

        <PostMenuLocationItem location={location} postType={postType} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PostMenuDropdown;
