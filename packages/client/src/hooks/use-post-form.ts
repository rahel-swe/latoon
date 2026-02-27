'use client';

import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Post, PostFormType } from '@contracts/shared/types/post-types';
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
import { useRouter } from '../i18n/navigation';

export const usePostForm = ({
  mode,
  post,
  authorId,
}: {
  authorId: string;
  mode: 'new' | 'edit';
  post?: Post;
}) => {
  const router = useRouter();
  const { files: media, clearDraft, addFiles } = useFileDraftStore();
  const { uploadPostMedia, isUploading } = useUploadPostMedia();
  const { mutate: createPost, isPending: isCreating } = useCreatePostMutation();
  const { mutate: updatePost, isPending: isUpdating } = useUpdatePostMutation();
  const queryClient = useQueryClient();

  const { initialValues } = usePostFormInitialValues({
    authorId,
    media,
    mode,
    post,
  });

  const form = useForm<PostFormType>({
    resolver: zodResolver(postSchema) as Resolver<PostFormType>,
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset(initialValues);
  }, [post?._id, authorId]);

  // Update media in draft store
  useEffect(() => {
    if (mode === 'edit' && post?.media) {
      clearDraft();
      addFiles(post.media);
    } else if (mode === 'new') clearDraft();
  }, [addFiles, clearDraft, mode, post]);

  useEffect(() => {
    form.setValue(
      'media',
      media.map(({ key, status, type, url }) => ({ key, url, type, status })),
      { shouldDirty: true },
    );
  }, [form, media]);

  const commitPostChanges = async () => {
    const values = form.getValues();

    const payload = await normalizePostPayload({
      values,
      media,
      uploadPostMedia,
    });

    const handleSuccess = () => {
      router.replace('/feed');
      clearDraft();
      form.reset();
    };

    if (mode === 'new') createPost(payload, { onSuccess: handleSuccess });
    else if (mode === 'edit' && post?._id) {
      updatePost(
        { id: post._id, ...payload },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ['posts', 'detail', post._id],
            });
            handleSuccess();
          },
        },
      );
    }
  };

  return {
    form,
    commitPostChanges,
    isUploading,
    isCreating,
    isUpdating,
  };
};
