'use client';

import type { Comment } from '@contracts/shared/types/comment-type';
import { useState } from 'react';
import { useLocaleDateFormatter } from '@/src/hooks/locale/use-locale-date-formatter';
import { useCommentItemState } from '@/src/hooks/use-comment-item-state';
import CommentSkeleton from '../skeletons/comment-skeleton';
import CommentEditForm from '../form/comment-edit-form';
import CommentItemActions from './comment-item-actions';
import CommentItemHeader from './comment-item-header';
import LocaleAwareTextContent from '../locale-aware-text-content';

interface CommentItemProps {
   comment: Comment;
   postId: string;
   maxDepth?: number;
}

export const CommentItem = ({ comment, postId }: CommentItemProps) => {
   const [isEditing, setIsEditing] = useState(false);
   const { fullDateTime } = useLocaleDateFormatter(comment.createdAt);
   const {
      currentUserId,
      sessionPending,
      likesPending,
      likesSummaryResponse,
      deleteComment,
      deletePending,
   } = useCommentItemState(comment._id, postId);

   if (sessionPending || likesPending || deletePending)
      return <CommentSkeleton />;

   return (
      <article id={comment._id} className="flex gap-3 px-4 py-2">
         <div className="flex flex-col flex-1">
            <CommentItemHeader
               authorName={comment.author.name}
               authorImage={comment.author.image}
               fullDateTime={fullDateTime}
            />

            {isEditing ? (
               <CommentEditForm
                  comment={comment}
                  onCancel={setIsEditing}
                  onSuccess={setIsEditing}
               />
            ) : (
               <>
                  <LocaleAwareTextContent
                     text={comment.content}
                     className="mt-2 text-sm"
                  />
                  <CommentItemActions
                     comment={comment}
                     isOwner={currentUserId === comment.author._id}
                     likesSummary={likesSummaryResponse!.data}
                     onDelete={() => deleteComment(comment._id)}
                     onEdit={() => setIsEditing(true)}
                  />
               </>
            )}
         </div>
      </article>
   );
};

export default CommentItem;
