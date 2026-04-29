'use client';

import { PostErrorKeys, PostFormType } from '@contracts/shared/types/post-type';
import { toast } from '@latoon/ui/components/sonner';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { FormProvider, useFieldArray, UseFormReturn } from 'react-hook-form';
import LocaleAwareTextarea from '../form/lacale-aware-textarea';
import MediaPreviewList from './media-preview-list';
import PostFormFooter from './post-form-footer';

type PostFormProps = {
   form: UseFormReturn<PostFormType>;
   onSetFileKeysToRemove?: (key: string) => void;
   toastMessage?: string;
   isUploading: boolean;
   isCreating?: boolean;
   isUpdating?: boolean;
};

const PostForm = ({
   form,
   onSetFileKeysToRemove,
   toastMessage,
   isCreating,
   isUploading = false,
   isUpdating = false,
}: PostFormProps) => {
   const tCreate = useTranslations('Create');

   const {
      watch,
      control,
      formState: { errors },
      clearErrors,
   } = form;
   const { prepend, fields, remove } = useFieldArray<PostFormType>({
      name: 'media',
      control,
   });

   // After success or fail the provided toast message
   useEffect(() => {
      if (toastMessage) toast.info(toastMessage, { duration: 3000 });
   }, [toastMessage]);

   useEffect(() => {
      // Clear content and media error when user was able to post
      const isAbleToPost = !!watch('media')?.length;
      if (isAbleToPost) clearErrors('content');

      // Clear type and location error when post was not event
      const isEventTruthy = !!watch('event');
      if (!isEventTruthy) {
         clearErrors('location');
         clearErrors('type');
      }
   }, [clearErrors, watch('media'), watch('event')]);

   const isSending = isUploading || isCreating || isUpdating;
   const validateErrorMessage =
      errors.root?.message ||
      errors.content?.message ||
      errors.media?.message ||
      errors.event?.message ||
      errors.location?.message ||
      errors.type?.message;

   return (
      <FormProvider {...form}>
         <div
            className={cn(
               'overflow-y-auto flex-1 app-scrollbar-style scrollbar-w-1 scrollbar-track-rounded-full'
            )}
         >
            <LocaleAwareTextarea
               className="rounded-4xl border-0 py-3 bg-transparent focus-visible:border-0 focus-visible:ring-0"
               isSending={isSending}
               placeholder={tCreate('PostForm.placeholder')}
            />

            <MediaPreviewList
               isSubmitting={isSending}
               mediaFiles={fields}
               onRemove={(index, key) => {
                  remove(index);
                  if (key) onSetFileKeysToRemove?.(key);
               }}
            />
         </div>

         {/* Render only one error at one time */}
         {validateErrorMessage && (
            <p className={'text-destructive ps-2 pb-2 text-sm'}>
               {tCreate(validateErrorMessage as PostErrorKeys)}
            </p>
         )}
         <PostFormFooter
            isSubmitting={isSending}
            onMediaChange={prepend}
            contentLength={watch('content')?.length ?? 0}
            isEvent={watch('event')}
         />
      </FormProvider>
   );
};
export default PostForm;
