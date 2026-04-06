"use client";

import { useBProgressRouter } from "@/src/hooks/use-bprogress-router";
import type { Post } from "@contracts/shared/types/post-type";
import { CardContent } from "@latoon/ui/components/card";
import PostMediaGrid from "./post-media-grid";
import PostStatusBadge from "./post-status-badge";
import LocaleAwareTextContent from "../locale-aware-text-content";

interface PostBodyProps {
  post: Post;
}

const PostCardBody = ({ post }: PostBodyProps) => {
  const { content, media, status } = post;
  const hasMedia = Boolean(media?.length);
  const router = useBProgressRouter();

  return (
    <CardContent
      className="relative grid"
      onClick={() => router.push(`/feed/${post._id}`)}
    >
      <LocaleAwareTextContent
        text={content}
        className={hasMedia ? "mb-4 mt-1" : "mt-1"}
      />

      {hasMedia && <PostMediaGrid media={media} />}

      <PostStatusBadge status={status} hasMedia={hasMedia} />
    </CardContent>
  );
};

export default PostCardBody;
