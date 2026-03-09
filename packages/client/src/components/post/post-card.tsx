import type { Post } from "@contracts/shared/types/post-types";
import { Card } from "@latoon/ui/components//card";
import PostBody from "./post-body";
import PostCardFooter from "./post-card-footer";
import PostCardHeader from "./post-card-header";
import { cn } from "@latoon/ui/lib/utils";

export type PostCardProps = {
  post: Post;
  className?: string;
};

const PostCard = ({ post, className }: PostCardProps) => {
  const hasMedia = post.media && post.media?.length > 0 ? true : false;

  return (
    <Card
      className={cn(
        "border-0 rounded-none border-b sm:border sm:rounded-xl gap-3 py-4.5",
        className,
      )}
    >
      <PostCardHeader post={post} />
      <PostBody post={post} />
      <PostCardFooter postId={post._id} hasMedia={hasMedia} />
    </Card>
  );
};

export default PostCard;
