'use client';

import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Post, PostFormType } from '@contracts/shared/types/post-types';
import { postSchema } from '@contracts/shared/schemas/post-schemas';
import { useUploadPostMedia } from '@/src/hooks/upload/use-upload-post-media';
import {
  useCreatePostMutation,
  useUpdatePostMutation,
} from '@/src/queries/post-query';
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
  const { uploadPostMedia, isUploading } = useUploadPostMedia();
  const { mutate: createPost, isPending: isCreating } = useCreatePostMutation();
  const { mutate: updatePost, isPending: isUpdating } = useUpdatePostMutation();
  const queryClient = useQueryClient();

  const { initialValues } = usePostFormInitialValues({
    authorId,
    mode,
    post,
  });

  const form = useForm<PostFormType>({
    resolver: zodResolver(postSchema) as Resolver<PostFormType>,
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset(initialValues);
  }, [initialValues]);

  const handleSuccess = () => {
    router.replace('/feed');
    form.reset();

    if (mode === 'edit' && post?._id)
      queryClient.invalidateQueries({
        queryKey: ['posts', 'detail', post._id],
      });
  };

  const commitPostChanges = async () => {
    const values = form.getValues();
    const payload = await normalizePostPayload({
      values,
      uploadPostMedia,
    });

    if (mode === 'new') createPost(payload, { onSuccess: handleSuccess });

    if (mode === 'edit' && post?._id)
      updatePost({ id: post._id, ...payload }, { onSuccess: handleSuccess });
  };

  return {
    form,
    commitPostChanges,
    isUploading,
    isCreating,
    isUpdating,
  };
};
