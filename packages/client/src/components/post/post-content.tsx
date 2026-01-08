import { cn } from '@/lib/utils';
import { Map } from 'lucide-react';
import type { Post } from 'shared';
import { Button } from '../ui/button';
import { CardContent } from '../ui/card';
import PostMediaCarousel from './post-media-carousel';
import PostRewardBadge from './post-reward-badge';
import PostStatusBadge from './post-status-badge';

interface PostContentProps {
  post: Post;
  showStatus: boolean;
}

const PostContent = ({ post, showStatus }: PostContentProps) => {
  const { content, media, status, locationUrl } = post;
  const hasMedia = Boolean(media?.length);

  return (
    <CardContent className="space-y-3 relative grid">
      {content && <p className="text-sm line-clamp-2">{content}</p>}

      {hasMedia && <PostMediaCarousel media={media} />}

      {/* Actions + Status */}
      <div className={`flex items-center ${!hasMedia && 'my-2'}`}>
        <div
          className={cn(
            'flex items-center gap-4',
            hasMedia ? 'absolute bottom-8 ml-6' : 'self-start'
          )}
        >
          {locationUrl && (
            <Button
              variant="secondary"
              size="sm"
              aria-label="View location"
              className="cursor-pointer"
              onClick={() => window.open(locationUrl, '_blank')}
            >
              <Map />
            </Button>
          )}
        </div>

        <PostRewardBadge reward={post.reward} isImage={hasMedia} />

        {showStatus && <PostStatusBadge status={status} isImage={hasMedia} />}
      </div>
    </CardContent>
  );
};

export default PostContent;
