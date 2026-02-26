'use client';

import { useCreateParams } from '@/src/hooks/use-create-params';
import { useLocaleTextStyle } from '@/src/hooks/use-locale-text-style';
import { useLocaleNumberFormatter } from '@/src/hooks/use-locale-number-formatter';
import { usePostForm } from '@/src/hooks/use-post-form';
import { CreateMode } from '@/src/layouts/create-layout';
import { authClient } from '@/src/lib/auth-client';
import { usePostByIdQuery } from '@/src/queries/posts-queries';
import { Button } from '@latoon/ui/components/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@latoon/ui/components/input-group';
import { Spinner } from '@latoon/ui/components/spinner';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import { FormProvider } from 'react-hook-form';
import EmojiPicker from '../emoji-picker';
import LocationInput from '../form/location-input';
import PostFormSkeleton from '../skeletons/post-form-skeleton';
import AddMedia from './add-media';
import MediaPreview from './media-preview';
import PostTypeSelect from './post-type-select';
import { useCreateStore } from '@/src/store/create-store';

const PostForm = ({ mode }: { mode: CreateMode }) => {
  const tCreate = useTranslations('Create');
  const { formatNumber } = useLocaleNumberFormatter();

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
    formState: { isDirty, isValid },
  } = form;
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

  const contentLength = content?.length ?? 0;

  return (
    <FormProvider {...form}>
      <div>
        <InputGroup className="has-[[data-slot=input-group-control]:focus-visible]:ring-0 dark:bg-transparent has-[[data-slot=input-group-control]:focus-visible]:border-ring-none border-0 mt-2 shadow-none">
          <InputGroupAddon
            align="block-start"
            className="border rounded-xl py-2 w-min"
          >
            <EmojiPicker isSubmitting={isSubmitting} />
            <AddMedia isSubmitting={isSubmitting} />
            <LocationInput isSubmitting={isSubmitting} />
            <PostTypeSelect />
          </InputGroupAddon>

          <InputGroupTextarea
            dir={localeStyle(content).dir}
            className={cn(
              'max-h-[calc(100vh-24rem)] sm:max-h-[calc(100vh-28.5rem)] overflow-x-auto rounded-4xl mt-1 app-scrollbar-style',
              localeStyle(content).localeClassName,
            )}
            placeholder={tCreate('PostForm.placeholder')}
            {...form.register('content')}
            disabled={isSubmitting}
            maxLength={1500}
          />

          <InputGroupText className="ms-auto me-2">
            <span>{formatNumber(contentLength)}</span>/{formatNumber(1500)}
          </InputGroupText>

          <MediaPreview isSubmitting={isSubmitting} />
        </InputGroup>

        <Button
          className="absolute top-4 inset-e-4"
          disabled={!isValid || isSubmitting || !isDirty}
          onClick={commitPostChanges}
        >
          {tCreate('submitButton.post')}
          {isSubmitting && <Spinner strokeWidth={3} />}
        </Button>
      </div>
    </FormProvider>
  );
};
export default PostForm;
