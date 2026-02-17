import { Skeleton } from '@latoon/ui/components/skeleton';

const AppHeaderRightSkeleton = () => {
  return (
    <div className="flex items-center gap-x-2 sm:gap-x-3">
      <Skeleton className="h-10 w-20 rounded-md " />

      <Skeleton className="h-10 w-10 rounded-md sm:hidden" />

      <Skeleton className="h-10 w-10 rounded-md" />

      <Skeleton className="h-11 w-11 rounded-se-md" />
    </div>
  );
};

export default AppHeaderRightSkeleton;
