import type { Post } from '@contracts/shared/types/post-types';
import { CardContent } from '@latoon/ui/components/card';
import PostContent from './post-content';
import PostMediaCarousel from './post-media-carousel';
import PostRewardBadge from './post-reward-badge';
import PostStatusBadge from './post-status-badge';

interface PostBodyProps {
  post: Post;
  showStatus: boolean;
}

const PostBody = ({ post, showStatus }: PostBodyProps) => {
  const { content, media, status } = post;
  const hasMedia = Boolean(media?.length);

  return (
    <CardContent className="space-y-3 relative grid">
      <PostContent text={content} />

      {hasMedia && <PostMediaCarousel media={media} />}

      <div className={`flex items-center ${!hasMedia && 'my-2'}`}>
        {/* <PostRewardBadge reward={post.reward} isImage={hasMedia} /> */}

        {showStatus && <PostStatusBadge status={status} isImage={hasMedia} />}
      </div>
    </CardContent>
  );
};

export default PostBody;
