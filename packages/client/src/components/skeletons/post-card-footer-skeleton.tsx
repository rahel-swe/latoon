import { CardFooter } from "@latoon/ui/components/card";
import { cn } from "@latoon/ui/lib/utils";
import { Bookmark, Heart, MessageCircle, Share2 } from "lucide-react";
import AvatarsGroupSkeleton from "./avatars-group-skeleton";

const PostCardFooterSkeleton = ({ className }: { className?: string }) => {
  return (
    <CardFooter className={cn("flex items-center justify-between", className)}>
      <div className="flex items-center border rounded-full px-4 py-2.5 gap-4">
        <Heart className="size-5 text-primary/50 animate-pulse" />
        <MessageCircle className="size-4.5 text-primary/50 animate-pulse" />
        <Share2 className="size-4.5 text-primary/50 animate-pulse" />
        <Bookmark className="size-5 text-primary/50 animate-pulse" />
      </div>

      <AvatarsGroupSkeleton />
    </CardFooter>
  );
};

export default PostCardFooterSkeleton;
