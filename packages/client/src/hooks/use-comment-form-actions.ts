import type { CommentFormType } from '@contracts/shared/types/comment-type';
import { useAuthRequiredAction } from '@/src/hooks/use-auth-required-action';
import { useCreateCommentMutation } from '@/src/queries/comments-query';

export const useCommentFormActions = () => {
   const { mutate, isPending: isCreating } = useCreateCommentMutation();
   const { requireAuth, openAuthDrawer, setOpenAuthDrawer } =
      useAuthRequiredAction();

   const submitComment = (data: CommentFormType, onSuccess: () => void) => {
      if (!requireAuth()) return;

      mutate(data, {
         onSuccess,
      });
   };

   return {
      isCreating,
      openAuthDrawer,
      setOpenAuthDrawer,
      submitComment,
   };
};
