import { cn } from '@latoon/ui/lib/utils';
import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';
import React from 'react';

const PostCardFooterButtonsSkeleton = ({
   className,
}: {
   className?: string;
}) => {
   return (
      <div
         className={cn(
            'flex items-center border rounded-full px-4 py-2.5 gap-4',
            className
         )}
      >
         <Heart className="size-5 text-primary/50 animate-pulse" />
         <MessageCircle className="size-4.5 text-primary/50 animate-pulse" />
         <Share2 className="size-4.5 text-primary/50 animate-pulse" />
         <Bookmark className="size-5 text-primary/50 animate-pulse" />
      </div>
   );
};

export default PostCardFooterButtonsSkeleton;
