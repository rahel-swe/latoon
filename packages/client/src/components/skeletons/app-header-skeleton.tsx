import { Skeleton } from "@latoon/ui/components/skeleton";
import { cn } from "@latoon/ui/lib/utils";

const AppHeaderSkeleton = () => {
  return (
    <div
      className={cn(
        "flex gap-3 items-center justify-between sm:gap-2",
        "h-18 ps-5 pe-2.5 sm:px-5  w-full transition-all duration-300 bg-background/0 rounded-b-4xl overflow-hidden",
        "fixed sm:sticky sm:top-0 z-40",
      )}
    >
      <Skeleton className="backdrop-blur-3xl border border-border/50 size-11.5 ms-2" />
      <div className="flex items-center gap-x-2 sm:gap-x-2 border border-border/50 sm:border-0 sm:bg-transparent backdrop-blur-3xl px-3 sm:px-0 py-1.5 rounded-full bg-secondary/40">
        <Skeleton className="h-10 w-20 rounded-md " />

        <Skeleton className="h-10 w-10 rounded-md sm:hidden" />

        <Skeleton className="h-10 w-10 rounded-md" />

        <Skeleton className="h-11 w-11 rounded-se-md" />
      </div>
    </div>
  );
};

export default AppHeaderSkeleton;
