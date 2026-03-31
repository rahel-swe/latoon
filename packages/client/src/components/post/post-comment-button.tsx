import { useLocaleNumberFormatter } from "@/src/hooks/locale/use-locale-number-formatter";
import { useBProgressRouter } from "@/src/hooks/use-bprogress-router";
import { useCommentsEngageQuery } from "@/src/queries/comments-query";
import { CommentEngage } from "@/src/types/comment-entities";
import { Button } from "@latoon/ui/components/button";
import { MessageCircle } from "lucide-react";

const PostCommentButton = ({ postId }: { postId: string }) => {
  const router = useBProgressRouter();
  const { isPending, data } = useCommentsEngageQuery(postId);
  const { formatNumber } = useLocaleNumberFormatter();

  if (isPending) return <p>Loading...</p>;

  const { count, hasUserCommented } = data?.data as CommentEngage;

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Comment on post"
      onClick={() => router.push(`/feed/${postId}`)}
      className="gap-1 hover:bg-transparent"
    >
      <MessageCircle
        className="size-4.5"
        fill={hasUserCommented ? "currentColor" : "none"}
      />
      {formatNumber(count)}
    </Button>
  );
};

export default PostCommentButton;
