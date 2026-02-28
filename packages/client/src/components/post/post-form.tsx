'use client';

import { useCreateParams } from '@/src/hooks/use-create-params';
import { useLocaleTextStyle } from '@/src/hooks/locale/use-locale-text-style';
import { usePostForm } from '@/src/hooks/use-post-form';
import { CreateMode } from '@/src/layouts/create-layout';
import { authClient } from '@/src/lib/auth-client';
import { usePostByIdQuery } from '@/src/queries/post-query';
import { useCreateStore } from '@/src/store/create-store';
import { Button } from '@latoon/ui/components/button';
import { Spinner } from '@latoon/ui/components/spinner';
import { Textarea } from '@latoon/ui/components/textarea';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import { FormProvider, useFieldArray } from 'react-hook-form';
import PostFormSkeleton from '../skeletons/post-form-skeleton';
import MediaPreviewList from './media-preview-list';
import PostFormFooter from './post-form-footer';
import { PostFormType } from '@contracts/shared/types/post-types';

const PostForm = ({ mode }: { mode: CreateMode }) => {
  const tCreate = useTranslations('Create');

  const [params] = useCreateParams();
  const { setError } = useCreateStore();

  const {
    data: postData,
    isLoading,
    error: postError,
  } = usePostByIdQuery(params.id);
  const {
    data: userData,
    error: userError,
    isPending,
  } = authClient.useSession();

  const { form, commitPostChanges, isUploading, isCreating, isUpdating } =
    usePostForm({
      authorId: userData?.user.id as string,
      mode,
      post: postData?.data,
    });
  const {
    control,
    formState: { isDirty, isValid },
  } = form;
  const { append, fields, remove } = useFieldArray<PostFormType>({
    name: 'media',
    control,
  });

  const content = form.watch('content');

  const { localeStyle } = useLocaleTextStyle();

  if (isLoading || isPending) return <PostFormSkeleton />;
  if (
    userError ||
    !userData?.user ||
    postError ||
    (mode === 'edit' && !postData)
  ) {
    setError(true);
    return null;
  }

  const isSubmitting = isUploading || isCreating || isUpdating;

  return (
    <FormProvider {...form}>
      <div className="h-[calc(100vh-4.55rem)] sm:h-[calc(100vh-9rem)]">
        <div
          className={cn(
            ' max-h-[calc(100vh-10.8rem)] h-full sm:max-h-[calc(100vh-15.05rem)]',
            'overflow-x-auto app-scrollbar-style scrollbar-w-2 scrollbar-track-rounded-full',
          )}
        >
          <Textarea
            dir={localeStyle(content).dir}
            className={cn(
              'rounded-4xl border-none dark:bg-transparent focus-visible:border-0 focus-visible:ring-0 resize-none flex-1',
              localeStyle(content).localeClassName,
            )}
            placeholder={tCreate('PostForm.placeholder')}
            {...form.register('content')}
            disabled={isSubmitting}
            maxLength={1500}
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
          onClick={commitPostChanges}
        >
          {tCreate('submitButton.post')}
          {isSubmitting && <Spinner strokeWidth={3} />}
        </Button>

        <PostFormFooter
          isSubmitting={isSubmitting}
          onMediaChange={(media) => append(media)}
          contentLength={content?.length ?? 0}
        />
      </div>
    </FormProvider>
  );
};
export default PostForm;
