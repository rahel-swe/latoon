import { useLocaleNumberFormatter } from "@/src/hooks/locale/use-locale-number-formatter";
import {
  useLikeResourceMutation,
  useUnlikeResourceMutation,
} from "@/src/queries/likes-query";
import { LikesSummary } from "@/src/types/likes-entities";
import { toast } from "@latoon/ui/components/sonner";
import { Toggle } from "@latoon/ui/components/toggle";
import { cn } from "@latoon/ui/lib/utils";
import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const ResourceLikeButton = ({
  resourceId,
  likesSummary,
  resourceType,
  className,
  iconClassName,
}: {
  resourceId: string;
  resourceType: "post" | "comment";
  likesSummary: LikesSummary;
  className?: string;
  iconClassName?: string;
}) => {
  const tToast = useTranslations("Common.toast");
  const { formatNumber } = useLocaleNumberFormatter();
  const [isLiked, setIsLiked] = useState(likesSummary?.hasUserLiked ?? false);

  const [likesCount, setLikesCount] = useState(likesSummary?.count);

  useEffect(() => {
    setIsLiked(likesSummary?.hasUserLiked ?? false);
    setLikesCount(likesSummary?.count);
  }, [likesSummary?.count, likesSummary?.hasUserLiked]);

  const { mutate: likePost, isPending: likePostPending } =
    useLikeResourceMutation(resourceType);
  const { mutate: unlikePost, isPending: unlikePostPending } =
    useUnlikeResourceMutation(resourceType);

  const handleLike = () => {
    if (likePostPending || unlikePostPending) return;

    const prevLiked = isLiked;
    const prevCount = likesCount;

    const nextLiked = !prevLiked;

    setIsLiked(nextLiked);
    setLikesCount((prev) => Math.max(0, nextLiked ? prev + 1 : prev - 1));

    const mutation = nextLiked ? likePost : unlikePost;

    mutation(resourceId, {
      onError: () => {
        setIsLiked(prevLiked);
        setLikesCount(prevCount);

        toast.error(tToast("error"));
      },
    });
  };

  return (
    <Toggle
      pressed={isLiked}
      onPressedChange={handleLike}
      aria-label={isLiked ? "Unlike resource" : "Like resource"}
      className={cn(
        "group cursor-pointer data-[state=on]:bg-transparent hover:bg-transparent hover:text-foreground gap-1",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-5",
          "transition-transform ease-in-out group-active:scale-140",
          isLiked && "text-destructive",
          iconClassName,
        )}
        fill={isLiked ? "currentColor" : "none"}
      />
      {likesCount ? (
        <span className="text-xs">{formatNumber(likesCount)}</span>
      ) : null}
    </Toggle>
  );
};

export default ResourceLikeButton;
