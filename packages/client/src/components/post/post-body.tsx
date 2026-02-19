import type { Post } from '@contracts/shared/types/post-types';
import { CardContent } from '@latoon/ui/components/card';
import PostContent from './post-content';
import PostMediaCarousel from './post-media-carousel';
import PostStatusBadge from './post-status-badge';

interface PostBodyProps {
  post: Post;
}

const PostBody = ({ post }: PostBodyProps) => {
  const { content, media, status } = post;
  const hasMedia = Boolean(media?.length);

  return (
    <CardContent className="space-y-3 relative grid">
      <PostContent text={content} />

      {hasMedia && <PostMediaCarousel media={media} />}

      <PostStatusBadge status={status} isImage={hasMedia} />
    </CardContent>
  );
};

export default PostBody;
