'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@latoon/ui/components/dropdown-menu';
import { authClient } from '@/src/lib/auth-client';
import { Flag, MoreVertical } from 'lucide-react';
import type {
  AppFile,
  LocationType,
  PostStatus,
  PostType,
} from '@contracts/shared/types/post-types';
import PostMenuDeleteItem from './post-menu-delete-item';
import PostMenuEditItem from './post-menu-edit-item';
import PostMenuMarkItem from './post-menu-mark-item';
import { POST_TYPE_CONFIG } from '@/src/config/post-type-config';
import PostMenuLocationItem from './post-menu-location-item';
import { useTranslations } from 'next-intl';
import { toast } from '@latoon/ui/components/sonner';

type PostDropdownMenuProps = {
  media?: AppFile[];
  authorId: string;
  postId: string;
  postType: PostType;
  currentStatus: PostStatus;
  location?: LocationType;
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
  const { showStatus, defaultStatus, nextStatus } = POST_TYPE_CONFIG[postType];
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
            <PostMenuMarkItem
              postId={postId}
              currentStatus={currentStatus}
              defaultStatus={defaultStatus}
              nextStatus={nextStatus}
              showStatus={showStatus}
            />
            <PostMenuEditItem postType={postType} postId={postId} />
            <PostMenuDeleteItem postId={postId} media={media} />
          </div>
        )}

        <PostMenuLocationItem location={location} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PostMenuDropdown;
