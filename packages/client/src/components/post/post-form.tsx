'use client';

import { useCreateParams } from '@/src/hooks/use-create-params';
import { usePostForm } from '@/src/hooks/use-post-form';
import { CreateMode } from '@/src/layouts/create-layout';
import { authClient } from '@/src/lib/auth-client';
import { usePostByIdQuery } from '@/src/queries/posts-queries';
import type { PostType } from '@contracts/shared/types/post-types';
import { Button } from '@latoon/ui/components/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@latoon/ui/components/input-group';
import { toast } from '@latoon/ui/components/sonner';
import { useEffect, useState } from 'react';
import { FormProvider } from 'react-hook-form';
import EmojiPicker from '../emoji-picker';
import LocationInput from '../form/location-input';
import AddMedia from './add-media';
import MediaPreview from './media-preview';
import PostTypeSelect from './post-type-select';

export default function PostForm({ mode }: { mode: CreateMode }) {
  const [params] = useCreateParams();
  const { data, isLoading } = usePostByIdQuery(params.id);
  const [authorId, setAuthorId] = useState('');
  const { form, isSubmiting, submitPost } = usePostForm({
    authorId,
    mode,
    post: data?.data,
  });

  useEffect(() => {
    const fetchAuthor = async () => {
      const { data } = await authClient.getSession();
      setAuthorId(data!.user!.id);
    };
    fetchAuthor();
  }, [setAuthorId]);

  if (isLoading) return <div>Post loading...</div>;

  return (
    <FormProvider {...form}>
      <div>
        <InputGroup className="has-[[data-slot=input-group-control]:focus-visible]:ring-0 dark:bg-transparent has-[[data-slot=input-group-control]:focus-visible]:border-ring-none border-0 mt-2 gap-0">
          <InputGroupAddon
            align="block-start"
            className="border rounded-xl py-2 w-min"
          >
            <EmojiPicker />
            <AddMedia isSubmiting={isSubmiting} />
            <LocationInput isSubmiting={isSubmiting} />
            <PostTypeSelect />
          </InputGroupAddon>

          <InputGroupTextarea
            id="textarea-code-32"
            className="h-full overflow-auto rounded-4xl"
            placeholder="Share your update with the community..."
            {...form.register('content')}
            disabled={isSubmiting}
            maxLength={1500}
          />

          <InputGroupText className="ms-auto me-2 mb-2">
            <span>{form.watch('content')?.length}</span>/1500
          </InputGroupText>

          <MediaPreview isSubmiting={isSubmiting} />
        </InputGroup>

        <Button
          className="absolute top-4 end-4"
          disabled={!form.formState.isValid || isSubmiting}
          onClick={() => {
            if (form.formState.isValid) submitPost();
            else toast.warning('Post form is invalid');
          }}
        >
          Post
        </Button>
      </div>
    </FormProvider>
  );
}
