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
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { cn } from '@latoon/ui/lib/utils';
import { isArabicFirstWords } from '@/src/lib/language-detector';

const PostForm = ({ mode }: { mode: CreateMode }) => {
  const tCreate = useTranslations('Create');
  const formater = useFormatter();
  const locale = useLocale();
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
  if (userError || postError) return <p>{tCreate('PostForm.error')}</p>;

  const isSubmitting = isUploading || isCreating || isUpdating;

  const content = form.watch('content');
  const contentLength = content?.length ?? 0;
  const numberOptions =
    locale === 'ps' ? { numberingSystem: 'arab' } : undefined;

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
            className={cn(
              'max-h-[calc(100vh-24rem)] sm:max-h-[calc(100vh-28.5rem)] overflow-x-auto rounded-4xl mt-1 placeholder:font-sans rtl:placeholder:font-arb',
              content && isArabicFirstWords(content)
                ? 'font-arb text-start'
                : 'font-eng text-start',
            )}
            placeholder={tCreate('PostForm.placeholder')}
            {...form.register('content')}
            disabled={isSubmitting}
            maxLength={1500}
          />

          <InputGroupText className="ms-auto me-2">
            <span>{formater.number(contentLength, numberOptions)}</span>/
            {formater.number(1500, numberOptions)}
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
