import PostCardSkeleton from "./post-card-skeleton";
import { cn } from "@latoon/ui/lib/utils";

const PostsGridSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "overflow-y-hidden sm:overflow-y-auto col-span-3 h-[calc(100dvh-6rem)] mt-18 mb-2 sm:mt-2.5 md:mt-3 mx-3",
        className,
      )}
    >
      <PostCardSkeleton />
    </div>
  );
};

export default PostsGridSkeleton;
