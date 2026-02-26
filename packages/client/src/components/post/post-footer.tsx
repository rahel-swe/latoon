'use client';

import { useCommentStore } from '@/src/store/comment-store';
import { Bookmark, MessageCircle, RotateCcw, Share } from 'lucide-react';
import { Button } from '@latoon/ui/components/button';
import { CardFooter } from '@latoon/ui/components/card';
import { Toggle } from '@latoon/ui/components/toggle';
import { cn } from '@latoon/ui/lib/utils';
import PostLike from './post-like';
import LikesAvatars from './likes-avatars';
import { usePostLikesQuery } from '@/src/queries/likes-queries';
import { authClient } from '@/src/lib/auth-client';
import PostCardFooterSkeleton from '../skeletons/post-card-footer-skeleton';

interface PostFooterProps {
  postId: string;
  hasMedia: boolean;
}

const PostFooter = ({ postId, hasMedia }: PostFooterProps) => {
  const { setOpen, setTargetPostId } = useCommentStore();

  const {
    data: likesResponse,
    isPending: likesPending,
    isFetching: likesFetching,
    refetch,
  } = usePostLikesQuery(postId);

  const { data: userData, isPending: userDataPending } =
    authClient.useSession();

  if (userDataPending || likesPending)
    return <PostCardFooterSkeleton className={hasMedia ? 'mt-2' : ''} />;

  if (!userData?.user || !likesResponse) {
    return (
      <Button
        className="mx-auto cursor-pointer"
        size={'icon'}
        onClick={() => refetch()}
      >
        <RotateCcw />
      </Button>
    );
  }

  return (
    <CardFooter
      className={cn('flex items-center justify-between', hasMedia && 'mt-2')}
    >
      <div className="flex items-center border rounded-full px-2 py-0.5">
        <PostLike
          postId={postId}
          likesData={likesResponse.data}
          userId={userData?.user.id}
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

      <LikesAvatars
        isLikesPending={likesFetching}
        likes={likesResponse?.data}
      />
      {/* <CommentSection comments={[]} postId={_id} /> */}
    </CardFooter>
  );
};

export default PostFooter;
