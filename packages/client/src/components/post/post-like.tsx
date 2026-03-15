import {
  useLikeResourceMutation,
  useUnlikeResourceMutation,
} from "@/src/queries/likes-query";
import { Like } from "@contracts/shared/types/post-type";
import { Toggle } from "@latoon/ui/components/toggle";
import { cn } from "@latoon/ui/lib/utils";
import { Heart } from "lucide-react";
import { useMemo, useState } from "react";

const PostLike = ({
  postId,
  likesData,
  userId,
}: {
  postId: string;
  likesData?: Like[];
  userId?: string;
}) => {
  const isInitiallyLiked = useMemo(
    () => likesData?.some((like) => like.user._id === userId),
    [likesData, userId],
  );

  const [isLiked, setIsLiked] = useState(isInitiallyLiked ?? false);

  const { mutate: likePost } = useLikeResourceMutation("post");
  const { mutate: unlikePost } = useUnlikeResourceMutation("post");

  const handleLike = () => {
    const nextLiked = !isLiked;
    setIsLiked(nextLiked);

    const mutation = nextLiked ? likePost : unlikePost;

    mutation(postId, {
      onError: () => setIsLiked(!nextLiked),
    });
  };

  return (
    <Toggle
      pressed={isLiked}
      onPressedChange={handleLike}
      aria-label={isLiked ? "Unlike post" : "Like post"}
      className={cn(
        "cursor-pointer data-[state=on]:bg-transparent  data-[state=on]:*:[svg]:stroke-destructive data-[state=on]:*:[svg]:fill-destructive active:scale-115 transition-transform ease-in-out",
      )}
    >
      <Heart className="size-5" />
    </Toggle>
  );
};

export default PostLike;
