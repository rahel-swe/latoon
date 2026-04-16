import { CardFooter } from '@latoon/ui/components/card';
import { cn } from '@latoon/ui/lib/utils';
import AvatarsGroupSkeleton from './avatars-group-skeleton';
import PostCardFooterButtonsSkeleton from './post-card-footer-buttons-skeleton';

const PostCardFooterSkeleton = ({ className }: { className?: string }) => {
   return (
      <CardFooter
         className={cn('flex items-center justify-between', className)}
      >
         <PostCardFooterButtonsSkeleton />
         <AvatarsGroupSkeleton />
      </CardFooter>
   );
};

export default PostCardFooterSkeleton;
