'use client';

import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type {
  Post,
  PostFormType,
  PostType,
} from '@contracts/shared/types/post-types';
import { postSchema } from '@contracts/shared/schemas/post-schemas';
import { useUploadPostMedia } from '@/src/hooks/use-upload-post-media';
import {
  useCreatePostMutation,
  useUpdatePostMutation,
} from '@/src/queries/posts-queries';
import { useFileDraftStore } from '@/src/store/file-draft-store';
import { normalizePostPayload } from '@/src/lib/normalize-post-payload';
import { useEffect, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { usePostFormInitialValues } from '@/src/hooks/use-post-form-initial-values';
import { useRouter } from 'next/navigation';

export function usePostForm({
  mode,
  post,
  authorId,
  type,
}: {
  authorId: string;
  mode: 'new' | 'edit';
  post?: Post;
  type: PostType;
}) {
  const { push } = useRouter();
  const { files: media, resetFilesDraft: resetDraft } = useFileDraftStore();
  const { uploadPostMedia, uploading } = useUploadPostMedia();
  const { mutate: createPost, isPending: creating } = useCreatePostMutation();
  const { mutate: updatePost, isPending: updating } = useUpdatePostMutation();
  const queryClient = useQueryClient();

  const { initialValues } = usePostFormInitialValues({
    authorId,
    media,
    mode,
    post,
    type,
  });

  const form = useForm<PostFormType>({
    resolver: zodResolver(postSchema) as Resolver<PostFormType>,
    defaultValues: initialValues(),
    mode: 'onChange',
  });

  // reset media in draft store
  useEffect(() => {
    if (mode === 'edit' && post)
      useFileDraftStore.setState({
        files: post.media ?? [],
      });
    else if (mode === 'new')
      useFileDraftStore.setState({
        files: [],
      });
  }, [mode, post]);

  // reset form with media and default data changes
  useEffect(() => {
    form.setValue('type', type);
    form.reset({
      ...form.getValues(),
      media: media.map(({ key, status, type, url }) => ({
        key,
        url,
        type,
        status,
      })),
    });
  }, [form, media, type]);

  const submitPost = async () => {
    const values = form.getValues();
    const payload = await normalizePostPayload({
      values,
      media,
      uploadPostMedia,
      type,
    });

    if (mode === 'new') {
      createPost(
        { ...payload, location: payload.location },
        {
          onSuccess: () => {
            push('/feed');
            resetDraft();
          },
        },
      );
      return;
    } else if (mode === 'edit' && post?._id)
      updatePost(
        { id: post?._id, ...payload },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ['posts', 'detail', post?._id],
            });
            push('/feed');
            resetDraft();
          },
        },
      );
  };

  return {
    form,
    submitPost,
    isSubmiting: uploading || creating || updating,
  };
}
