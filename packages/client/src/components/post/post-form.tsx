'use client';

import { CreateMode } from '@/src/app/[locale]/(app)/create/[type]/page';
import { useCreateParams } from '@/src/hooks/use-create-params';
import { usePostForm } from '@/src/hooks/use-post-form';
import { authClient } from '@/src/lib/auth-client';
import { usePostByIdQuery } from '@/src/queries/posts-queries';
import type { Post, PostType } from '@contracts/shared/types/post-types';
import { Button } from '@latoon/ui/components/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from '@latoon/ui/components/input-group';
import { toast } from '@latoon/ui/components/sonner';
import { AtSignIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FormProvider } from 'react-hook-form';
import LocationInput from '../form/location-input';
import AddMedia from './add-media';
import MediaPreview from './media-preview';
import PostTypeSelect from './post-type-select';

export default function PostForm() {
  const [params] = useCreateParams();
  const { data, isLoading } = usePostByIdQuery(params.id);
  const [post, setPost] = useState<Post>();
  const [authorId, setAuthorId] = useState('');
  const { form, isSubmiting, submitPost } = usePostForm({
    authorId,
    mode: (params.mode as CreateMode) ?? 'new',
    type: params.type as PostType,
    post,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPost(data?.data);

    const fetchAuthor = async () => {
      const { data } = await authClient.getSession();
      setAuthorId(data!.user!.id);
    };
    fetchAuthor();
  }, [data?.data, setAuthorId]);

  if (isLoading) return <div>Post loading...</div>;

  return (
    <FormProvider {...form}>
      <div className="pt-2">
        <InputGroup className="has-[[data-slot=input-group-control]:focus-visible]:ring-0 dark:bg-transparent has-[[data-slot=input-group-control]:focus-visible]:border-ring-none border-0">
          <InputGroupAddon
            align="block-end"
            className="border rounded-xl py-2 w-min"
          >
            <InputGroupButton variant="outline" size="icon-sm">
              <AtSignIcon />
            </InputGroupButton>
            <AddMedia isSubmiting={isSubmiting} />
            <LocationInput isSubmiting={isSubmiting} />
          </InputGroupAddon>

          <InputGroupTextarea
            id="textarea-code-32"
            className="min-h-45 max-h-[calc(100dvh-14rem)] scroll-auto-hide"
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
        <PostTypeSelect className="absolute top-20 right-7" />
        <Button
          className="absolute top-4 end-4"
          disabled={!form.formState.isValid}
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
