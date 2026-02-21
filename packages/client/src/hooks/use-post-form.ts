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
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { usePostFormInitialValues } from '@/src/hooks/use-post-form-initial-values';
import { useRouter } from 'next/navigation';
import { useLocationStore } from '../store/location-store';

export const usePostForm = ({
  mode,
  post,
  authorId,
  type,
}: {
  authorId: string;
  mode: 'new' | 'edit';
  post?: Post;
  type: PostType;
}) => {
  const { push } = useRouter();
  const { files: media, clearDraft, addFiles } = useFileDraftStore();
  const { uploadPostMedia, uploading } = useUploadPostMedia();
  const { mutateAsync: createPost, isPending: creating } =
    useCreatePostMutation();
  const { mutate: updatePost, isPending: updating } = useUpdatePostMutation();
  const queryClient = useQueryClient();
  const { clearCoordinates } = useLocationStore();

  const { initialValues } = usePostFormInitialValues({
    authorId,
    media,
    mode,
    post,
    type,
  });

  const form = useForm<PostFormType>({
    resolver: zodResolver(postSchema) as Resolver<PostFormType>,
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset(initialValues);
  }, [initialValues, form]);

  // Update media in draft store
  useEffect(() => {
    if (mode === 'edit' && post?.media) {
      clearDraft();
      clearCoordinates();
      addFiles(post.media);
    } else if (mode === 'new') clearDraft();
  }, [addFiles, clearCoordinates, clearDraft, mode, post]);

  useEffect(() => {
    form.setValue('type', type);
    form.setValue(
      'media',
      media.map(({ key, status, type, url }) => ({
        key,
        url,
        type,
        status,
      })),
      {
        shouldDirty: true,
      },
    );
  }, [form, media, type]);

  const submitPost = form.handleSubmit(async (values) => {
    const payload = await normalizePostPayload({
      values,
      media,
      uploadPostMedia,
      type,
    });

    if (mode === 'new') {
      await createPost(payload);
      push('/feed');
      clearDraft();
    } else if (mode === 'edit' && post?._id)
      updatePost(
        { id: post?._id, ...payload },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ['posts', 'detail', post?._id],
            });
            push('/feed');
            clearDraft();
          },
        },
      );

    clearCoordinates();
    form.reset();
  });

  return {
    form,
    submitPost,
    isSubmiting: uploading || creating || updating,
  };
};
