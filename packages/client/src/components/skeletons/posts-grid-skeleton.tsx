import PostCardSkeleton from "./post-card-skeleton";
import { cn } from "@latoon/ui/lib/utils";

const PostsGridSkeleton = ({ className }: { className?: string }) => {
  return (
    <main
      className={cn(
        "overflow-y-hidden sm:overflow-y-auto col-span-3 h-[calc(100dvh-4.55rem)] pt-27 sm:pt-11.5 md:pt-3 px-3",
        className,
      )}
    >
      <PostCardSkeleton />
    </main>
  );
};

export default PostsGridSkeleton;
