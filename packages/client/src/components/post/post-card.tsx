import type { Post } from "@contracts/shared/types/post-types";
import { Card } from "@latoon/ui/components//card";
import PostBody from "./post-body";
import PostCardFooter from "./post-card-footer";
import PostCardHeader from "./post-card-header";

export type PostCardProps = {
  post: Post;
};

const PostCard = ({ post }: PostCardProps) => {
  const hasMedia = post.media && post.media?.length > 0 ? true : false;

  return (
    <Card className="border-0 rounded-none border-b sm:border sm:rounded-xl gap-3 py-4.5">
      <PostCardHeader post={post} />
      <PostBody post={post} />
      <PostCardFooter postId={post._id} hasMedia={hasMedia} />
    </Card>
  );
};

export default PostCard;
