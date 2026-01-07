import { Card } from '@/components/ui/card';
import type { Post, PostType } from 'shared';
import PostContent from './post-content';
import PostFooter from './post-footer';
import PostHeader from './post-header';
import { POST_TYPE_CONFIG } from '@/config/post-type-config';

export type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const { type } = post;
  const { nextStatus, showStatus } = POST_TYPE_CONFIG[type as PostType];

  return (
    <Card className="flex flex-col w-full overflow-hidden">
      <PostHeader post={post} showStatus={showStatus} nextStatus={nextStatus} />
      <PostContent post={post} showStatus={showStatus} />
      <PostFooter post={post} />
    </Card>
  );
}
