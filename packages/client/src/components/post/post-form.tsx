'use client';

import { useCreateParams } from '@/src/hooks/use-create-params';
import { usePostForm } from '@/src/hooks/use-post-form';
import { CreateMode } from '@/src/layouts/create-layout';
import { usePostByIdQuery } from '@/src/queries/posts-queries';
import { Button } from '@latoon/ui/components/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@latoon/ui/components/input-group';
import { FormProvider } from 'react-hook-form';
import EmojiPicker from '../emoji-picker';
import LocationInput from '../form/location-input';
import AddMedia from './add-media';
import MediaPreview from './media-preview';
import PostTypeSelect from './post-type-select';
import { Spinner } from '@latoon/ui/components/spinner';
import PostFormSkeleton from '../skeletons/post-form-skeleton';
import { authClient } from '@/src/lib/auth-client';

const buttonLabel = {
  isUploading: 'Uploading',
  isCreating: 'Creating',
  isUpdating: 'Updating',
};

export default function PostForm({ mode }: { mode: CreateMode }) {
  const [params] = useCreateParams();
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

  if (isLoading || isPending) return <PostFormSkeleton />;
  if (userError || postError)
    return (
      <p>
        We couldn’t load your post. Please try reloading the page or check your
        connection.
      </p>
    );

  const isSubmitting = isUploading || isCreating || isUpdating;

  const getButtonLabel = () => {
    if (isUploading) return 'Uploading...';
    if (isCreating) return 'Creating...';
    if (isUpdating) return 'Updating...';
    return 'Post';
  };

  return (
    <FormProvider {...form}>
      <div>
        <InputGroup className="has-[[data-slot=input-group-control]:focus-visible]:ring-0 dark:bg-transparent has-[[data-slot=input-group-control]:focus-visible]:border-ring-none border-0 mt-2">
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
            className="max-h-[calc(100vh-24rem)] sm:max-h-[calc(100vh-28.5rem)] overflow-x-auto rounded-4xl mt-1"
            placeholder="Share your update with the community..."
            {...form.register('content')}
            disabled={isSubmitting}
            maxLength={1500}
          />

          <InputGroupText className="ms-auto me-2">
            <span>{form.watch('content')?.length}</span>/1500
          </InputGroupText>

          <MediaPreview isSubmitting={isSubmitting} />
        </InputGroup>

        <Button
          className="absolute top-4 inset-e-4"
          disabled={!isValid || isSubmitting || !isDirty}
          onClick={commitPostChanges}
        >
          {getButtonLabel()}
          {isSubmitting && <Spinner strokeWidth={3} />}
        </Button>
      </div>
    </FormProvider>
  );
}
