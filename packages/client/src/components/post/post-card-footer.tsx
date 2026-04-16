'use client';

import { CardFooter } from '@latoon/ui/components/card';
import { cn } from '@latoon/ui/lib/utils';
import LikesAvatars from './likes-avatars';
import PostCardFooterButtons from './post-card-footer-buttons';

interface PostCardFooterProps {
   postId: string;
   hasMedia: boolean;
}

const PostCardFooter = ({ postId, hasMedia }: PostCardFooterProps) => {
   const resourceParams = { resourceId: postId, resourceType: 'post' } as const;

   return (
      <CardFooter
         className={cn('flex items-center justify-between', hasMedia && 'mt-2')}
      >
         <PostCardFooterButtons
            resourceParams={resourceParams}
            postId={postId}
            hasMedia={hasMedia}
         />

         <LikesAvatars resourceParams={resourceParams} hasMedia={hasMedia} />
      </CardFooter>
   );
};

export default PostCardFooter;
