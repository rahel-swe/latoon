import {
  Bookmark,
  HeartHandshake,
  MessageCircleHeart,
  Share,
} from 'lucide-react';
import type { Post } from 'shared';
import CommentInput from '../form/comment-input';
import { Button } from '../ui/button';
import { CardFooter } from '../ui/card';
import { Toggle } from '../ui/toggle';
import { Separator } from '../ui/separator';

interface PostFooterProps {
  post: Post;
}

const PostFooter = ({ post }: PostFooterProps) => {
  const { likesCount, commentsCount, sharesCount } = post;

  return (
    <CardFooter className="grid place-items-center -mt-6 gap-4 sm:-mt-2">
      <div className="flex items-center justify-between gap-4 mx-auto w-full">
        <div className="flex">
          <div className="flex flex-col items-center">
            <Toggle
              aria-label="Like post"
              className="data-[state=on]:bg-transparent  data-[state=on]:*:[svg]:stroke-emerald-500 cursor-pointer"
            >
              <HeartHandshake
                className="size-4.5"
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
            <Button variant="ghost" size="icon" aria-label="Comment on post">
              <MessageCircleHeart className="size-4" strokeWidth={2.5} />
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
                className="size-4"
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
          // variant=""
          className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-blue-500 data-[state=on]:*:[svg]:stroke-blue-500 cursor-pointer"
        >
          <Bookmark
            className="size-4"
            strokeWidth={2.5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </Toggle>
      </div>
      <Separator />
      <CommentInput />
    </CardFooter>
  );
};

export default PostFooter;
