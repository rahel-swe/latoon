import {
  useLikeResourceMutation,
  useUnlikeResourceMutation,
} from "@/src/queries/likes-query";
import { LikesEngage } from "@/src/types/likes-entities";
import { Toggle } from "@latoon/ui/components/toggle";
import { cn } from "@latoon/ui/lib/utils";
import { Heart } from "lucide-react";
import { useState } from "react";

const ResourceLikeButton = ({
  resourceId,
  likesEngage,
  resourceType,
  className,
  iconClassName,
}: {
  resourceId: string;
  resourceType: "post" | "comment";
  likesEngage?: LikesEngage;
  className?: string;
  iconClassName?: string;
}) => {
  const [isLiked, setIsLiked] = useState(likesEngage?.hasUserLiked ?? false);

  const [likesCount, setLikesCount] = useState(likesEngage?.count ?? 0);

  console.log(likesEngage);

  const { mutate: likePost } = useLikeResourceMutation(resourceType);
  const { mutate: unlikePost } = useUnlikeResourceMutation(resourceType);

  const handleLike = () => {
    const prevLiked = isLiked;
    const prevCount = likesCount;

    const nextLiked = !prevLiked;

    setIsLiked(nextLiked);
    setLikesCount((prev) => Math.max(0, prev + (nextLiked ? 1 : -1)));

    const mutation = nextLiked ? likePost : unlikePost;

    mutation(resourceId, {
      onError: () => {
        setIsLiked(prevLiked);
        setLikesCount(prevCount);
      },
    });
  };

  return (
    <Toggle
      pressed={isLiked}
      onPressedChange={handleLike}
      aria-label={isLiked ? "Unlike resource" : "Like resource"}
      className={cn(
        "cursor-pointer data-[state=on]:bg-transparent hover:bg-transparent hover:text-foreground active:scale-115 transition-transform ease-in-out gap-1",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-5 text-destructive",
          isLiked ? "text-destructive" : "text-foreground",
          iconClassName,
        )}
        fill={isLiked ? "currentColor" : "none"}
      />
      {likesEngage && <span className="text-xs">{likesCount}</span>}
    </Toggle>
  );
};

export default ResourceLikeButton;
