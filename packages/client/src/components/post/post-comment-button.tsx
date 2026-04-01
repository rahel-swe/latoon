import { useLocaleNumberFormatter } from "@/src/hooks/locale/use-locale-number-formatter";
import { useBProgressRouter } from "@/src/hooks/use-bprogress-router";
import { CommentEngage } from "@/src/types/comment-entities";
import { Button } from "@latoon/ui/components/button";
import { MessageCircle } from "lucide-react";

const PostCommentButton = ({
  postId,
  commentEngage,
}: {
  postId: string;
  commentEngage?: CommentEngage;
}) => {
  const router = useBProgressRouter();
  const { formatNumber } = useLocaleNumberFormatter();

  const { count, hasUserCommented } = commentEngage ?? {
    count: 0,
    hasUserCommented: false,
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Comment on post"
      onClick={() => router.push(`/feed/${postId}`)}
      className="gap-1 dark:hover:bg-transparent"
    >
      <MessageCircle
        className="size-4.5"
        fill={hasUserCommented ? "currentColor" : "none"}
      />
      {count ? <span className="text-xs">{formatNumber(count)}</span> : null}
    </Button>
  );
};

export default PostCommentButton;
