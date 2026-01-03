import type { Post } from 'shared';
import { CardContent } from '../ui/card';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { MessageCircleMore, Map } from 'lucide-react';
import PostStatusBadge from './post-status-badge';
import { toast } from 'sonner';

interface PostContentProps {
  post: Post;
}

const PostContent = ({ post }: PostContentProps) => {
  const { content, media, status, locationUrl } = post;
  const hasMedia = Boolean(media?.length);

  return (
    <CardContent className="space-y-3 relative grid">
      {content && <p className="text-sm line-clamp-2">{content}</p>}

      {media?.length ? (
        <div className="grid auto-rows-min gap-2 overflow-hidden rounded-md">
          {media.map((file) => {
            switch (file.type) {
              case 'image':
                return (
                  <img
                    key={file.key}
                    src={file.url}
                    alt="post image"
                    className="rounded-md w-full object-cover"
                  />
                );
              case 'video':
                return (
                  <video
                    key={file.key}
                    src={file.url}
                    controls
                    className="rounded-md w-full object-cover"
                  />
                );

              default:
                return null;
            }
          })}
        </div>
      ) : null}

      {/* Actions + Status */}
      <div className={`flex items-center ${!hasMedia && 'my-2'}`}>
        <div
          className={cn(
            'flex items-center gap-4',
            hasMedia ? 'absolute bottom-8 ml-6' : 'self-start'
          )}
        >
          <Button
            variant="secondary"
            size="sm"
            className="cursor-pointer bg-secondary/50 backdrop-blur-sm"
            aria-label="Open Message"
            onClick={() => toast.info('Messaging is comming soon!')}
          >
            <MessageCircleMore />
          </Button>
          {locationUrl && (
            <Button
              variant="secondary"
              size="sm"
              aria-label="View location"
              className="cursor-pointer bg-secondary/50 backdrop-blur-sm"
              onClick={() => window.open(locationUrl, '_blank')}
            >
              <Map />
            </Button>
          )}
        </div>

        {status && (
          <PostStatusBadge status={status} isImage={Boolean(media?.length)} />
        )}
      </div>
    </CardContent>
  );
};

export default PostContent;
