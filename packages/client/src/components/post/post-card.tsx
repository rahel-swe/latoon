import type { Post } from '@contracts/shared/types/post-type';
import { Card } from '@latoon/ui/components//card';
import PostCardBody from './post-card-body';
import PostCardFooter from './post-card-footer';
import PostCardHeader from './post-card-header';
import { cn } from '@latoon/ui/lib/utils';

export type PostCardProps = {
   post: Post;
   className?: string;
   enableDetailNavigation?: boolean;
};

const PostCard = ({
   post,
   className,
   enableDetailNavigation = true,
}: PostCardProps) => {
   const hasMedia = post.media && post.media?.length > 0 ? true : false;

   return (
      <Card
         className={cn(
            'ring-0 border-b shadow-none rounded-none bg-background gap-3 py-4.5',
            className
         )}
      >
         <PostCardHeader post={post} />
         <PostCardBody
            post={post}
            enableDetailNavigation={enableDetailNavigation}
         />
         <PostCardFooter postId={post._id} hasMedia={hasMedia} />
      </Card>
   );
};

export default PostCard;
