import { Card } from '@/components/ui/card';
import type { Post } from 'shared';
import PostContent from './post-content';
import PostFooter from './post-footer';
import PostHeader from './post-header';

export type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  return (
    <Card className="basis-xs grow max-w-lg shadow-none relative">
      <PostHeader post={post} />
      <PostContent post={post} />
      <PostFooter post={post} />
    </Card>
  );
}
