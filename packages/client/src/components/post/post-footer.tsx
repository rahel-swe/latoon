'use client';

import { useCommentStore } from '@/src/store/comment-store';
import { Bookmark, HeartHandshake, MessageCircle, Share } from 'lucide-react';
import type { Post } from '@contracts/shared/types/post-types';
import { Button } from '@latoon/ui/components/button';
import { CardFooter } from '@latoon/ui/components/card';
import { Toggle } from '@latoon/ui/components/toggle';
import CommentSection from './comment-section';

interface PostFooterProps {
  post: Post;
}

const PostFooter = ({ post }: PostFooterProps) => {
  const { likesCount, commentsCount, sharesCount, _id } = post;
  const { setOpen, setTargetPostId } = useCommentStore();

  return (
    <CardFooter className="grid place-items-center -mt-6 gap-4 sm:-mt-2">
      <div className="flex items-center justify-between gap-4 mx-auto w-full">
        <div className="flex">
          <div className="flex flex-col items-center">
            <Toggle
              aria-label="Like post"
              className="data-[state=on]:bg-transparent  data-[state=on]:*:[svg]:stroke-emerald-500  cursor-pointer"
            >
              <HeartHandshake
                className="size-5"
                strokeWidth={2.5}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </Toggle>

            <span className="text-[0.7rem] font-extralight cursor-pointer">
              {likesCount ?? 0}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Comment on post"
              onClick={() => {
                setTargetPostId(_id);
                setOpen(true);
              }}
            >
              <MessageCircle className="size-4.5" strokeWidth={2.5} />
            </Button>
            <span className="text-[0.7rem] font-extralight cursor-pointer">
              {commentsCount ?? 0}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <Button
              aria-label="Share post"
              variant={'ghost'}
              size="icon"
              className=""
            >
              <Share
                className="size-4.5"
                strokeWidth={2.3}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </Button>
            <span className="text-[0.7rem] font-extralight cursor-pointer">
              {sharesCount ?? 0}
            </span>
          </div>
        </div>

        <Toggle
          aria-label="Save post"
          size="sm"
          className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-blue-500 data-[state=on]:*:[svg]:stroke-blue-500 cursor-pointer"
        >
          <Bookmark
            className="size-5"
            strokeWidth={2.5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </Toggle>
      </div>
      <CommentSection comments={[]} postId={_id} />
    </CardFooter>
  );
};

export default PostFooter;
