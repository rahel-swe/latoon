'use client';

import { Skeleton } from '@latoon/ui/components/skeleton';
import { cn } from '@latoon/ui/lib/utils';

const CommentSkeleton = ({ className }: { className?: string }) => {
   return (
      <article className={cn('flex gap-3 px-4 py-3', className)}>
         <Skeleton className="mt-1 size-9 rounded-full shrink-0" />

         <div className="flex flex-1 flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
               <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-16" />
               </div>
               <Skeleton className="h-3 w-20" />
            </div>

            <div className="space-y-2">
               <Skeleton className="h-4 w-full" />
               <Skeleton className="h-4 w-3/4" />
            </div>

            <div className="flex items-center justify-between gap-4">
               <div className="flex items-center gap-3">
                  <Skeleton className="h-7 w-14 rounded-full" />
                  <Skeleton className="h-7 w-18 rounded-full" />
               </div>
               <div className="flex items-center gap-3">
                  <Skeleton className="h-7 w-7 rounded-full" />
                  <Skeleton className="h-7 w-7 rounded-full" />
               </div>
            </div>
         </div>
      </article>
   );
};

export default CommentSkeleton;
