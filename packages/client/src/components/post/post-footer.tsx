'use client';

import { useCommentStore } from '@/src/store/comment-store';
import { Bookmark, Heart, MessageCircle, Share } from 'lucide-react';
import type { Post } from '@contracts/shared/types/post-types';
import { Button } from '@latoon/ui/components/button';
import { CardFooter } from '@latoon/ui/components/card';
import { Toggle } from '@latoon/ui/components/toggle';
import CommentSection from './comment-section';
import { Avatar, AvatarFallback } from '@latoon/ui/components/avatar';
import { cn } from '@latoon/ui/lib/utils';

interface PostFooterProps {
  post: Post;
}

const PostFooter = ({ post }: PostFooterProps) => {
  const { _id } = post;
  const { setOpen, setTargetPostId } = useCommentStore();
  const hasMedia = post.media && post.media?.length > 0 ? true : false;

  return (
    <CardFooter
      className={cn('flex items-center justify-between', hasMedia && 'mt-2')}
    >
      <div className="flex items-center border rounded-full px-2 py-0.5">
        <Toggle
          aria-label="Like post"
          className="cursor-pointer data-[state=on]:bg-transparent  data-[state=on]:*:[svg]:stroke-destructive data-[state=on]:*:[svg]:fill-destructive"
        >
          <Heart className="size-5" />
        </Toggle>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Comment on post"
          onClick={() => {
            setTargetPostId(_id);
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

      <Avatar>
        <AvatarFallback />
      </Avatar>
      {/* <CommentSection comments={[]} postId={_id} /> */}
    </CardFooter>
  );
};

export default PostFooter;
