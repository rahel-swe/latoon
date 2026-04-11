import { Skeleton } from "@latoon/ui/components/skeleton";
import { cn } from "@latoon/ui/lib/utils";

const AppHeaderSkeleton = () => {
  return (
    <div
      className={cn(
        "flex gap-3 items-center justify-between sm:gap-2",
        "h-18 sm:h-16 ps-3.5 pe-2.5 sm:px-5 w-full transition-all",
        "fixed sm:sticky sm:top-0 z-40",
      )}
    >
      <div className="flex items-center gap-3">
        <Skeleton className="backdrop-blur-3xl border border-border/50 size-12 ms-2 rounded-full" />
        <Skeleton className="hidden sm:block w-18 h-5 mt-4" />
        <Skeleton className="hidden md:block w-70 h-12" />
      </div>
      <div className="flex items-center gap-x-2 sm:gap-x-2 border border-border/50 sm:border-0 sm:bg-transparent backdrop-blur-3xl px-3 sm:px-0 py-1.5 rounded-full bg-secondary/40">
        <Skeleton className="hidden sm:block h-10 w-20 rounded-md " />

        <Skeleton className="h-10 w-10 rounded-md" />

        <Skeleton className="h-10 w-10 rounded-md" />

        <Skeleton className="size-10 scale-125 sm:scale-115 sm:ms-1.5 ltr:translate-x-1.5 rtl:-translate-x-1.5 sm:translate-x-0 rounded-full" />
      </div>
    </div>
  );
};

export default AppHeaderSkeleton;
