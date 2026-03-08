import { Button } from "@latoon/ui/components/button";
import { useRouter as useNextIntlRouter } from "@/src/i18n/navigation";
import { MessageCircle } from "lucide-react";
import { useRouter } from "@bprogress/next/app";

const PostCommentButton = ({ postId }: { postId: string }) => {
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });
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
