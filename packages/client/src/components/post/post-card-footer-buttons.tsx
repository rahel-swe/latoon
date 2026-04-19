'use client';

import PostCardFooterButtonsSkeleton from '../skeletons/post-card-footer-buttons-skeleton';
import PostCommentButton from './post-comment-button';
import ResourceLikeButton from './resource-like-button';
import ResourceSaveButton from './resource-save-button';
import {
   ResourceParams,
   usePostFooterSummaryQuery,
} from '@/src/hooks/use-post-footer-summary-query';
import ResourceShareButton from './resource-share-button';

type PostCardFooterButtonsProps = {
   resourceParams: ResourceParams;
   postId: string;
   hasMedia: boolean;
};

const PostCardFooterButtons = ({
   resourceParams,
   postId,
   hasMedia,
}: PostCardFooterButtonsProps) => {
   const resourceId = resourceParams.resourceId;
   const {
      isPending,
      likesSummary,
      savesSummary,
      sharesSummary,
      commentsSummary,
   } = usePostFooterSummaryQuery({
      resourceParams,
      postId,
   });

   if (isPending)
      return (
         <PostCardFooterButtonsSkeleton className={hasMedia ? 'mt-2' : ''} />
      );

   return (
      <div className="flex items-center rounded-full border gap-x-1 px-3 py-0.5">
         <ResourceLikeButton
            resourceId={resourceId}
            resourceType="post"
            likesSummary={likesSummary!.data}
         />
         <PostCommentButton postId={postId} commentSummary={commentsSummary} />
         <ResourceShareButton
            resourceId={resourceId}
            resourceType={resourceParams.resourceType}
            contentToShare={`/feed/${postId}`}
            sharesSummary={sharesSummary!.data}
         />
         <ResourceSaveButton
            resourceId={resourceId}
            resourceType={resourceParams.resourceType}
            savesSummary={savesSummary!.data}
         />
      </div>
   );
};

export default PostCardFooterButtons;
