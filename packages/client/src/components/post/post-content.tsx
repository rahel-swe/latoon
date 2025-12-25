import { BadgeCheck, BadgeHelp } from 'lucide-react';
import { CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import type { PostState } from './post-card';

export type PostContentType = {
  text?: string;
  image?: string;
  video?: string;
};

interface PostContentProps {
  content: PostContentType;
  isResolved: boolean;
  state: PostState;
}

const PostContent = ({ content, isResolved, state }: PostContentProps) => {
  return (
    <CardContent className="space-y-3 relative">
      {content.text && <p className="text-sm line-clamp-2">{content.text}</p>}
      {content.image && (
        <div className="grid auto-rows-min gap-2 overflow-hidden rounded-md ">
          <img
            src={content.image}
            alt="post"
            className="rounded-md w-full object-cover"
          />
        </div>
      )}
      {content.video && (
        <video
          src={content.video}
          controls
          className="rounded-md w-full object-cover"
        />
      )}
      <Badge
        className={`${
          isResolved
            ? 'bg-green-200 text-green-950'
            : ' bg-[#171717] text-white dark:bg-white  dark:text-[#171717]'
        } absolute bottom-6 right-2 -rotate-45 backdrop-blur-2xl`}
      >
        {isResolved ? <BadgeCheck className="h-4 w-4 mr-1" /> : <BadgeHelp />}
        {state}
      </Badge>
    </CardContent>
  );
};

export default PostContent;
