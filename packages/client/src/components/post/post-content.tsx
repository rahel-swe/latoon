import type { PostStatus } from 'shared';
import { CardContent } from '../ui/card';
import PostStatusBadge from './post-status-badge';
import { Button } from '../ui/button';
import { Map, MessageCircleMore } from 'lucide-react';

export type PostContentType = {
  text?: string;
  image?: string;
  video?: string;
};

interface PostContentProps {
  content: PostContentType;
  status: PostStatus;
}

const PostContent = ({ content, status }: PostContentProps) => {
  const isMedia = Boolean(content.image) || Boolean(content.video);
  return (
    <CardContent className="space-y-3 relative grid">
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
      <div className={`flex items-center ${!isMedia && 'my-2'}`}>
        <div
          className={`${
            isMedia ? 'absolute bottom-10 ml-6' : ' self-start'
          } flex items-center gap-4`}
        >
          <Button variant="secondary" size="sm" className="cursor-pointer">
            <MessageCircleMore className=" " />{' '}
          </Button>
          <Button variant="secondary" size="sm" className="cursor-pointer">
            <Map className="" />{' '}
          </Button>
        </div>

        <PostStatusBadge status={status} isImage={Boolean(content.image)} />
      </div>
    </CardContent>
  );
};

export default PostContent;
