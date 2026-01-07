import {
  Bookmark,
  HeartHandshake,
  MessageCircleHeart,
  Share2,
} from 'lucide-react';
import type { Post } from 'shared';
import { Button } from '../ui/button';
import { CardFooter } from '../ui/card';

interface PostFooterProps {
  post: Post;
}

const PostFooter = ({ post }: PostFooterProps) => {
  const { likesCount, commentsCount, sharesCount } = post;

  return (
    <CardFooter className="flex items-center justify-between -mt-4 sm:-mt-2">
      <div className="flex items-center justify-between gap-4 mx-auto w-full">
        <div className="flex">
          <div className="flex flex-col items-center">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Like post"
              className="text-emerald-500"
            >
              <HeartHandshake
                className="size-4.5"
                strokeWidth={2.5}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </Button>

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
            <Button variant="ghost" size="icon" aria-label="Share post">
              <Share2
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

        <Button
          variant="ghost"
          size="icon"
          aria-label="Save post"
          className="text-sky-400"
        >
          <Bookmark
            className="size-4"
            strokeWidth={2.5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </Button>
      </div>
    </CardFooter>
  );
};

export default PostFooter;
