import type { Post } from "@contracts/shared/types/post-type";
import { CardContent } from "@latoon/ui/components/card";
import TextContent from "./text-content";
import PostMediaGrid from "./post-media-grid";
import PostStatusBadge from "./post-status-badge";
import { useRouter as useNextIntlRouter } from "@/src/i18n/navigation";
import { useRouter } from "@bprogress/next/app";

interface PostBodyProps {
  post: Post;
}

const PostBody = ({ post }: PostBodyProps) => {
  const { content, media, status } = post;
  const hasMedia = Boolean(media?.length);
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });

  return (
    <CardContent
      className="relative grid"
      onClick={() => router.push(`/feed/${post._id}`)}
    >
      <TextContent text={content} className={hasMedia ? "mb-4 mt-1" : "mt-1"} />

      {hasMedia && <PostMediaGrid media={media} />}

      <PostStatusBadge status={status} hasMedia={hasMedia} />
    </CardContent>
  );
};

export default PostBody;
