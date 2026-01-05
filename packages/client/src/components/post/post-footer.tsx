import {
  ArrowBigDownDash,
  ArrowBigUpDash,
  Bookmark,
  MessageCircleMore,
  Share,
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
            <div>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Like post"
                className="text-primary"
              >
                <ArrowBigUpDash
                  className=""
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Like post"
                className="text-red-400"
              >
                <ArrowBigDownDash
                  className=""
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </Button>
            </div>
            <span className="text-[0.7rem] font-extralight cursor-pointer">
              {likesCount ?? 0}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <Button variant="ghost" size="icon-sm" aria-label="Comment on post">
              <MessageCircleMore className="" strokeWidth={2.5} />
            </Button>
            <span className="text-[0.7rem] font-extralight cursor-pointer">
              {commentsCount ?? 0}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <Button variant="ghost" size="icon-sm" aria-label="Share post">
              <Share
                className=""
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

        <Button variant="ghost" size="icon-sm" aria-label="Save post">
          <Bookmark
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
