'use client';

import { useUploadPostMedia } from '@/src/hooks/upload/use-upload-post-media';
import { normalizePostPayload } from '@/src/lib/normalize-post-payload';
import { useCreatePostMutation } from '@/src/queries/post-query';
import { postSchema } from '@contracts/shared/schemas/post-schemas';
import type { PostFormType } from '@contracts/shared/types/post-types';
import { zodResolver } from '@hookform/resolvers/zod';
import { type Resolver, useForm } from 'react-hook-form';
import { useRouter as useNextIntlRouter } from '@/src/i18n/navigation';
import { useRouter } from '@bprogress/next/app';

export const usePostCreate = () => {
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });
  const { uploadPostMedia, isUploading } = useUploadPostMedia();
  const { mutate: createPost, isPending: isCreating } = useCreatePostMutation();

  const defaultValues: PostFormType = {
    content: '',
    media: [],
    type: 'news',
    status: 'active',
    location: { longitude: null, latitude: null },
  };

  const form = useForm<PostFormType>({
    resolver: zodResolver(postSchema) as Resolver<PostFormType>,
    defaultValues,
    mode: 'onChange',
  });

  const handleSuccess = () => {
    router.replace('/feed');
  };

  const commitPostChanges = async (values: PostFormType) => {
    const payload = await normalizePostPayload({
      values,
      uploadPostMedia,
    });

    createPost(payload, { onSuccess: handleSuccess });
  };

  return {
    form,
    commitPostChanges,
    isUploading,
    isCreating,
  };
};
