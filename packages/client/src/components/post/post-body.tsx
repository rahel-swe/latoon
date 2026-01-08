import { cn } from '@/lib/utils';
import { Map } from 'lucide-react';
import type { Post } from 'shared';
import { Button } from '../ui/button';
import { CardContent } from '../ui/card';
import PostMediaCarousel from './post-media-carousel';
import PostRewardBadge from './post-reward-badge';
import PostStatusBadge from './post-status-badge';
import PostContent from './post-content';

interface PostBodyProps {
  post: Post;
  showStatus: boolean;
}

const PostBody = ({ post, showStatus }: PostBodyProps) => {
  const { content, media, status, locationUrl } = post;
  const hasMedia = Boolean(media?.length);

  return (
    <CardContent className="space-y-3 relative grid">
      <PostContent text={content} />

      {hasMedia && <PostMediaCarousel media={media} />}

      {/* Actions + Status */}
      <div className={`flex items-center ${!hasMedia && 'my-2'}`}>
        {locationUrl && (
          <Button
            variant="secondary"
            size="sm"
            aria-label="View location"
            onClick={() => window.open(locationUrl, '_blank')}
            className={cn(
              'flex items-center gap-4 cursor-pointer',
              hasMedia ? 'absolute bottom-8 ml-6' : 'self-start'
            )}
          >
            <Map />
          </Button>
        )}

        <PostRewardBadge reward={post.reward} isImage={hasMedia} />

        {showStatus && <PostStatusBadge status={status} isImage={hasMedia} />}
      </div>
    </CardContent>
  );
};

export default PostBody;
