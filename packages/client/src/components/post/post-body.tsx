import type { Post } from "@contracts/shared/types/post-types";
import { CardContent } from "@latoon/ui/components/card";
import PostContent from "./post-content";
import PostMediaGrid from "./post-media-grid";
import PostStatusBadge from "./post-status-badge";

interface PostBodyProps {
  post: Post;
}

const PostBody = ({ post }: PostBodyProps) => {
  const { content, media, status } = post;
  const hasMedia = Boolean(media?.length);

  return (
    <CardContent className="relative grid">
      <PostContent
        text={content}
        id={post._id}
        className={hasMedia ? "mb-4 mt-1" : "mt-1"}
      />

      {hasMedia && <PostMediaGrid media={media} />}

      <PostStatusBadge status={status} hasMedia={hasMedia} />
    </CardContent>
  );
};

export default PostBody;
