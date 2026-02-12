import { Card } from '@latoon/ui/components//card';
import type { Post, PostType } from '@contracts/shared/types/post-types';
import PostBody from './post-body';
import PostFooter from './post-footer';
import PostHeader from './post-header';
import { POST_TYPE_CONFIG } from '@/src/config/post-type-config';

export type PostCardProps = {
  post: Post;
};

const PostCard = ({ post }: PostCardProps) => {
  const { type } = post;
  const { showStatus } = POST_TYPE_CONFIG[type as PostType];

  return (
    <Card className="flex flex-col w-full overflow-hidden border-0 rounded-none border-b sm:border sm:rounded-xl">
      <PostHeader post={post} />
      <PostBody post={post} showStatus={showStatus} />
      <PostFooter post={post} />
    </Card>
  );
};

export default PostCard;
