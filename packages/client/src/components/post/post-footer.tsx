'use client';

import { useCommentStore } from '@/src/store/comment-store';
import { Bookmark, MessageCircle, Share } from 'lucide-react';
import type { Post } from '@contracts/shared/types/post-types';
import { Button } from '@latoon/ui/components/button';
import { CardFooter } from '@latoon/ui/components/card';
import { Toggle } from '@latoon/ui/components/toggle';
import { cn } from '@latoon/ui/lib/utils';
import PostLike from './post-like';
import LikesAvatars from './likes-avatars';
import { usePostLikesQuery } from '@/src/queries/likes-queries';
import { authClient } from '@/src/lib/auth-client';

interface PostFooterProps {
  postId: string;
  hasMedia: boolean;
}

const PostFooter = ({ postId, hasMedia }: PostFooterProps) => {
  const { setOpen, setTargetPostId } = useCommentStore();
  const { isLoading, data: likesData } = usePostLikesQuery(postId);
  const { data: userData } = authClient.useSession();

  return (
    <CardFooter
      className={cn('flex items-center justify-between', hasMedia && 'mt-2')}
    >
      <div className="flex items-center border rounded-full px-2 py-0.5">
        <PostLike
          postId={postId}
          isLiked={Boolean(
            likesData?.data.some((like) => like.user._id === userData?.user.id),
          )}
        />

        <Button
          variant="ghost"
          size="icon"
          aria-label="Comment on post"
          onClick={() => {
            setTargetPostId(postId);
            setOpen(true);
          }}
        >
          <MessageCircle className="size-4.5" />
        </Button>

        <Button aria-label="Share post" variant={'ghost'} size="icon">
          <Share className="size-4.5" />
        </Button>

        <Toggle
          aria-label="Save post"
          size="sm"
          className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-blue-500 data-[state=on]:*:[svg]:stroke-blue-500 cursor-pointer"
        >
          <Bookmark className="size-5" />
        </Toggle>
      </div>

      <LikesAvatars isLikesLoading={isLoading} likes={likesData?.data} />
      {/* <CommentSection comments={[]} postId={_id} /> */}
    </CardFooter>
  );
};

export default PostFooter;
