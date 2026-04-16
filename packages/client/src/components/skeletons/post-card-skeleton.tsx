'use client';

import { Avatar } from '@latoon/ui/components/avatar';
import { Badge } from '@latoon/ui/components/badge';
import { Card, CardContent, CardHeader } from '@latoon/ui/components/card';
import { Skeleton } from '@latoon/ui/components/skeleton';
import PostCardFooterSkeleton from './post-card-footer-skeleton';
import { cn } from '@latoon/ui/lib/utils';

const PostCardSkeleton = ({ className }: { className?: string }) => {
   return (
      <div className={cn('col-span-3 min-h-0 flex-1 pb-2 sm:pt-2', className)}>
         <Card
            className={cn(
               'w-full h-full bg-background shadow-none border-0 rounded-none',
               className
            )}
         >
            {/* Header */}
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
               {/* Left side: profile image + name/date */}
               <div className="flex items-center gap-2">
                  <Avatar className="size-11">
                     <Skeleton className="h-full w-full rounded-full" />
                  </Avatar>
                  <div className="flex flex-col gap-1">
                     <Skeleton className="h-4 w-24" /> {/* name */}
                     <Skeleton className="h-3 w-16" /> {/* date */}
                  </div>
               </div>

               {/* Right side: badge + three dots */}
               <div className="flex items-center gap-3">
                  <Badge variant="secondary">
                     <Skeleton className="h-4 w-10" />
                  </Badge>

                  <Skeleton className="h-5.5 w-2" />
               </div>
            </CardHeader>

            {/* Body: text + media */}
            <CardContent className="space-y-3 h-full flex flex-col">
               <Skeleton className="h-4 w-full shrink" /> {/* text line */}
               <Skeleton className="h-4 w-3/4 shrink" /> {/* text line */}
               <Skeleton className="min-h-60 h-full flex-1 w-full rounded-md" />
               {/* media */}
            </CardContent>

            {/* Footer */}
            <PostCardFooterSkeleton />
         </Card>
      </div>
   );
};
export default PostCardSkeleton;
