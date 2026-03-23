import { useBProgressRouter } from "@/src/hooks/use-bprogress-router";
import { Button } from "@latoon/ui/components/button";
import { MessageCircle } from "lucide-react";

const PostCommentButton = ({ postId }: { postId: string }) => {
  const router = useBProgressRouter();
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Comment on post"
      onClick={() => router.push(`/feed/${postId}`)}
    >
      <MessageCircle className="size-4.5" />
    </Button>
  );
};

export default PostCommentButton;
