'use client';

import { useInfiniteCommentsQuery } from '@/src/queries/comments-query';
import CommentSkeleton from '../skeletons/comment-skeleton';
import CommentCreateForm from '../form/comment-create-form';
import CommentItem from './comment-item';

export interface CommentsListProps {
   maxDepth?: number;
   postId: string;
}

const CommentsList = ({ postId, maxDepth = 5 }: CommentsListProps) => {
   const { data, isPending } = useInfiniteCommentsQuery(postId);
   const comments = data?.pages.flatMap((page) => page.data) ?? [];

   return (
      <section className="w-full max-w-2xl mx-auto space-y-6 mb-12 sm:mb-0">
         <CommentCreateForm postId={postId} />

         <div className="divide-y divide-border">
            {isPending ? (
               Array.from({ length: 2 }).map((_, index) => (
                  <CommentSkeleton key={index} />
               ))
            ) : comments.length ? (
               comments.map((comment) => (
                  <CommentItem
                     key={comment._id}
                     comment={comment}
                     postId={postId}
                     maxDepth={maxDepth}
                  />
               ))
            ) : (
               <p className="px-4 py-6 text-sm text-muted-foreground">
                  No comments yet.
               </p>
            )}
         </div>
      </section>
   );
};

export default CommentsList;
