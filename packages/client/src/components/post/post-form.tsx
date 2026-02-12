'use client';

import { Card, CardContent } from '@latoon/ui/components/card';
import { Textarea } from '@latoon/ui/components/textarea';
import { usePostForm } from '@/src/hooks/use-post-form';
import { FormProvider } from 'react-hook-form';
import type { Post, PostType } from '@contracts/shared/types/post-types';
import PostFormAddMedia from './post-form-add-media';
import PostFormHeader from './post-form-header';
import PostFormMediaPreview from './post-form-media-preview';
import LocationInput from '../form/location-input';

export type PostMode = 'new' | 'edit';

export default function PostForm({
  type,
  mode,
  post,
  authorId,
}: {
  mode: PostMode;
  type: PostType;
  post?: Post;
  authorId: string;
}) {
  const { form, submitPost, isSubmiting, postTypeConfig } = usePostForm({
    mode,
    type,
    post,
    authorId,
  });

  return (
    <FormProvider {...form}>
      <Card className="w-full border-border/0 shadow-none">
        <PostFormHeader
          type={type as PostType}
          onSubmit={submitPost}
          isSubmiting={isSubmiting}
        />
        <CardContent className="grid gap-4 flex-1 px-0 sm:px-2">
          <Textarea
            placeholder="Write what is happening around you..."
            {...form.register('content')}
            className="text-wrap wrap-break-word max-w-[88dvw] overflow-auto resize-none scroll-smooth scrollbar-hide max-h-56 border-border/30 focus-visible:border-border/90 rounded-sm dark:bg-transparent focus-visible:ring-ring/0 shadow-none"
            disabled={isSubmiting}
            maxLength={500}
          />
          <PostFormMediaPreview isSubmiting={isSubmiting} />

          <div className="flex w-min gap-3">
            <PostFormAddMedia isSubmiting={isSubmiting} />

            {postTypeConfig.location && (
              <LocationInput isSubmiting={isSubmiting} />
            )}
          </div>
        </CardContent>
      </Card>
    </FormProvider>
  );
}
