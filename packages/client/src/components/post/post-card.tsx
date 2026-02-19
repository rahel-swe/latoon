import type { Post } from '@contracts/shared/types/post-types';
import { Card } from '@latoon/ui/components//card';
import PostBody from './post-body';
import PostFooter from './post-footer';
import PostHeader from './post-header';

export type PostCardProps = {
  post: Post;
};

const PostCard = ({ post }: PostCardProps) => {
  return (
    <Card className="flex flex-col w-full overflow-hidden border-0 rounded-none border-b sm:border sm:rounded-xl">
      <PostHeader post={post} />
      <PostBody post={post} />
      <PostFooter post={post} />
    </Card>
  );
};

export default PostCard;
