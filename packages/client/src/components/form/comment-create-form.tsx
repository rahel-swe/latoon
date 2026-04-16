import { useCommentFormActions } from '@/src/hooks/use-comment-form-actions';
import { commentSchema } from '@contracts/shared/schemas/comment-schema';
import type { CommentFormType } from '@contracts/shared/types/comment-type';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@latoon/ui/components/button';
import { toast } from '@latoon/ui/components/sonner';
import { Spinner } from '@latoon/ui/components/spinner';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import { FormProvider, useForm } from 'react-hook-form';
import AuthRequiredDrawer from '../auth-required-drawer';
import UserAvatar from '../user-avatar';
import CommentContentInput from './comment-content-input';

type CommentFormProps = {
   postId: string;
};

const CommentCreateForm = ({ postId }: CommentFormProps) => {
   const tCommon = useTranslations('Common');
   const tPostComment = useTranslations('Feed.postComment');
   const { isCreating, openAuthDrawer, setOpenAuthDrawer, submitComment } =
      useCommentFormActions();

   const form = useForm({
      resolver: zodResolver(commentSchema),
      defaultValues: {
         content: '',
         postId,
      },
      mode: 'onChange',
   });
   const {
      handleSubmit,
      reset,
      formState: { isValid, isSubmitting },
   } = form;

   const onSend = async ({ content, postId }: CommentFormType) => {
      submitComment({ content, postId }, () => {
         toast.success(tPostComment('createSuccess'));
         reset();
      });
   };

   return (
      <>
         <FormProvider {...form}>
            <div
               className={cn(
                  'bg-input dark:bg-input backdrop-blur-3xl rounded-xl',
                  'w-[calc(100%-0.5rem)] flex items-center fixed px-1.5 bottom-0 z-40 mb-1  -translate-x-1/2 inset-e-1/2 ltr:inset-s-1/2',
                  'sm:static sm:inset-x-auto sm:translate-x-0 sm:mx-auto sm:w-[80%] sm:rounded-xl sm:mt-2'
               )}
            >
               <UserAvatar className="size-8 rounded-full self-start mt-[0.4rem]" />
               <CommentContentInput
                  isSending={isSubmitting || isCreating}
                  placeholder={tPostComment('contentPlaceholder')}
                  className="py-3 ps-1.5 pe-0 min-h-7 max-h-50"
               />
               <Button
                  size={'sm'}
                  type="submit"
                  onClick={handleSubmit(onSend)}
                  variant={'secondary'}
                  className={cn('cursor-pointer self-end mb-1.5')}
                  disabled={!isValid || isSubmitting || isCreating}
               >
                  {tCommon('send')}
                  {isCreating && <Spinner />}
               </Button>
            </div>
         </FormProvider>
         <AuthRequiredDrawer
            open={openAuthDrawer}
            onOpenChange={setOpenAuthDrawer}
         />
      </>
   );
};

export default CommentCreateForm;
