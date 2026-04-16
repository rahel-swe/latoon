import { authClient } from '@/src/lib/auth-client';
import { useDeleteCommentMutation } from '@/src/queries/comments-query';
import { useLikesSummaryQuery } from '@/src/queries/likes-query';

export const useCommentItemState = (commentId: string, postId: string) => {
   const { data: session, isPending: sessionPending } = authClient.useSession();
   const { data: likesSummaryResponse, isPending: likesPending } =
      useLikesSummaryQuery({
         resourceId: commentId,
         resourceType: 'comment',
      });
   const { mutate: deleteComment, isPending: deletePending } =
      useDeleteCommentMutation(postId);

   return {
      currentUserId: session?.user.id,
      sessionPending,
      likesPending,
      likesSummaryResponse,
      deleteComment,
      deletePending,
   };
};
