import { useLocaleNumberFormatter } from "@/src/hooks/locale/use-locale-number-formatter";
import {
  useLikeResourceMutation,
  useUnlikeResourceMutation,
} from "@/src/queries/likes-query";
import { Like } from "@contracts/shared/types/post-type";
import { Toggle } from "@latoon/ui/components/toggle";
import { cn } from "@latoon/ui/lib/utils";
import { Heart } from "lucide-react";
import { useMemo, useState } from "react";

const ResourceLikeButton = ({
  resourceId,
  likesData,
  resourceType,
  userId,
  className,
  iconClassName,
}: {
  resourceId: string;
  resourceType: "post" | "comment";
  likesData?: Like[];
  userId?: string;
  className?: string;
  iconClassName?: string;
}) => {
  const { formatNumber } = useLocaleNumberFormatter();

  const isInitiallyLiked = useMemo(
    () => likesData?.some((like) => like.user._id === userId),
    [likesData, userId],
  );

  const [isLiked, setIsLiked] = useState(isInitiallyLiked ?? false);

  const { mutate: likePost } = useLikeResourceMutation(resourceType);
  const { mutate: unlikePost } = useUnlikeResourceMutation(resourceType);

  const handleLike = () => {
    const nextLiked = !isLiked;
    setIsLiked(nextLiked);

    const mutation = nextLiked ? likePost : unlikePost;

    mutation(resourceId, {
      onError: () => setIsLiked(!nextLiked),
    });
  };

  return (
    <Toggle
      pressed={isLiked}
      onPressedChange={handleLike}
      aria-label={isLiked ? "Unlike resource" : "Like resource"}
      className={cn(
        "cursor-pointer data-[state=on]:bg-transparent  data-[state=on]:*:[svg]:stroke-destructive data-[state=on]:*:[svg]:fill-destructive active:scale-115 transition-transform ease-in-out gap-1",
        className,
      )}
    >
      <Heart className={cn("size-5", iconClassName)} />
      {likesData && likesData.length > 0 && (
        <span>{formatNumber(likesData.length)}</span>
      )}
    </Toggle>
  );
};

export default ResourceLikeButton;
