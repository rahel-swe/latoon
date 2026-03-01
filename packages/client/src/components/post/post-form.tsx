'use client';

import { PostFormType } from '@contracts/shared/types/post-types';
import { Button } from '@latoon/ui/components/button';
import { Spinner } from '@latoon/ui/components/spinner';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import { FormProvider, useFieldArray, UseFormReturn } from 'react-hook-form';
// import PostFormSkeleton from '../skeletons/post-form-skeleton';
import MediaPreviewList from './media-preview-list';
import PostFormContent from './post-form-content';
import PostFormFooter from './post-form-footer';

const PostForm = ({
  isCreating,
  isUpdating = false,
  isUploading = false,
  commitPostChanges,
  form,
}: {
  form: UseFormReturn<PostFormType>;
  commitPostChanges: (values: PostFormType) => Promise<void>;
  isUploading: boolean;
  isCreating?: boolean;
  isUpdating?: boolean;
}) => {
  const tCreate = useTranslations('Create');

  const {
    watch,
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = form;
  const { prepend, fields, remove } = useFieldArray<PostFormType>({
    name: 'media',
    control,
  });

  const isSubmitting = isUploading || isCreating || isUpdating;

  return (
    <FormProvider {...form}>
      <div className="h-[calc(100vh-4.55rem)] sm:h-[calc(100vh-9rem)]">
        <div
          className={cn(
            ' max-h-[calc(100vh-10.58rem)] h-full sm:max-h-[calc(100vh-15.05rem)]',
            'overflow-x-auto app-scrollbar-style scrollbar-w-2 scrollbar-track-rounded-full',
          )}
        >
          <PostFormContent
            isSubmitting={isSubmitting}
            placeholder={tCreate('PostForm.placeholder')}
          />

          <MediaPreviewList
            isSubmitting={isSubmitting}
            mediaFiles={fields}
            onRemove={(index) => remove(index)}
          />
        </div>

        <Button
          className="absolute top-4 inset-e-4"
          disabled={!isValid || isSubmitting || !isDirty}
          onClick={handleSubmit(commitPostChanges)}
        >
          {tCreate('submitButton.post')}
          {isSubmitting && <Spinner strokeWidth={3} />}
        </Button>

        <PostFormFooter
          isSubmitting={isSubmitting}
          onMediaChange={prepend}
          contentLength={watch('content')?.length ?? 0}
        />
      </div>
    </FormProvider>
  );
};
export default PostForm;
