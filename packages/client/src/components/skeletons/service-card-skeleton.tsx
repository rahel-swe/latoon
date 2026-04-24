'use client';

import { Card, CardContent, CardFooter } from '@latoon/ui/components/card';
import { Skeleton } from '@latoon/ui/components/skeleton';
import { cn } from '@latoon/ui/lib/utils';

const ServiceCardSkeleton = ({ className }: { className?: string }) => {
   return (
      <div
         className={cn('grid md:grid-cols-2 lg:grid-cols-3 gap-4', className)}
      >
         <Card className="relative p-2 shadow-none gap-y-4">
            {/* Thumbnail / Icon area */}
            <div className="w-full">
               <Skeleton className="w-full h-50 rounded-2xl" />
            </div>

            {/* Content */}
            <CardContent className="relative z-10 flex flex-col justify-between h-full">
               <div className="flex flex-col justify-between gap-y-2">
                  {/* Category badge */}
                  <Skeleton className="h-6 w-24 rounded-full" />

                  {/* Title */}
                  <Skeleton className="h-7 w-3/4" />

                  {/* Description (2 lines) */}
                  <div className="space-y-1">
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-2/3" />
                  </div>

                  {/* Address line with map pin icon placeholder */}
                  <div className="flex items-center gap-1">
                     <Skeleton className="size-4 rounded-full" />
                     <Skeleton className="h-3 w-40" />
                  </div>
                  <div className="flex items-center gap-1">
                     <Skeleton className="size-4 rounded-full" />
                     <Skeleton className="h-3 w-40" />
                  </div>
               </div>

               {/* Footer buttons */}
               <CardFooter className="my-3 justify-between px-0">
                  <div className="flex items-center gap-x-2">
                     {/* Like, Share, Save buttons */}

                     <Skeleton className="size-10 rounded-full" />
                     <Skeleton className="size-10 rounded-full" />
                  </div>

                  <div className="flex items-center gap-x-2">
                     <Skeleton className="size-10 rounded-full" />
                     <Skeleton className="size-10 rounded-full" />
                     <Skeleton className="size-12 rounded-full" />
                  </div>
               </CardFooter>
            </CardContent>
         </Card>
      </div>
   );
};

export default ServiceCardSkeleton;
