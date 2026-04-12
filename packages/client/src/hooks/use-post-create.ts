'use client';

import { useUploadPostMedia } from '@/src/hooks/upload/use-upload-post-media';
import { useNormalizePostPayload } from '@/src/hooks/use-normalize-post-payload';
import { useCreatePostMutation } from '@/src/queries/posts-query';
import { postSchema } from '@contracts/shared/schemas/post-schema';
import type { PostFormType } from '@contracts/shared/types/post-type';
import { zodResolver } from '@hookform/resolvers/zod';
import { type Resolver, useForm } from 'react-hook-form';
import { useBProgressRouter } from './use-bprogress-router';
import { useState } from 'react';

export const usePostCreate = () => {
  const router = useBProgressRouter();
  const { uploadPostMedia, isUploading } = useUploadPostMedia();
  const { mutate: createPost, isPending: isCreating } = useCreatePostMutation();
  const [createMessage, setCreateMessage] = useState('');
  const normalizePostPayload = useNormalizePostPayload();

  const defaultValues: PostFormType = {
    event: false,
    content: '',
    media: [],
    status: 'active',
  };

  const form = useForm<PostFormType>({
    resolver: zodResolver(postSchema) as Resolver<PostFormType>,
    defaultValues,
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const handleSuccess = () => {
    router.replace('/feed');
    setCreateMessage('Post created successfully!');
  };

  const commitPostChanges = form.handleSubmit(async (values) => {
    const { payload, success, message } = await normalizePostPayload({
      payload: values,
      uploadPostMedia,
    });

    if (!success) {
      setCreateMessage(message || 'Failed to create post. Please try again.');
      return;
    }

    createPost(payload, { onSuccess: handleSuccess });
  });

  return {
    form,
    createMessage,
    commitPostChanges,
    isUploading,
    isCreating,
  };
};
