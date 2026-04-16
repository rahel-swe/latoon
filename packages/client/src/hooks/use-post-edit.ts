'use client';

import { useUploadPostMedia } from '@/src/hooks/upload/use-upload-post-media';
import { useUpdatePostMutation } from '@/src/queries/posts-query';
import { postSchema } from '@contracts/shared/schemas/post-schema';
import type { Post, PostFormType } from '@contracts/shared/types/post-type';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { type Resolver, useForm } from 'react-hook-form';
import { useBProgressRouter } from './use-bprogress-router';
import { useState } from 'react';
import { fileSyncService } from '../services/file/file-sync-service';

export const usePostEditForm = (post: Post, fileKeysToRemove: string[]) => {
   const router = useBProgressRouter();
   const { uploadPostMedia, isUploading } = useUploadPostMedia();
   const { mutate: updatePost, isPending: isUpdating } =
      useUpdatePostMutation();
   const queryClient = useQueryClient();
   const [editMessage, setEditMessage] = useState('');

   const defaultValues: PostFormType = {
      event: post.event,
      type: post.type,
      media: post.media,
      content: post.content,
      location: post.location,
      status: post.status ?? 'active',
   };

   const form = useForm<PostFormType>({
      resolver: zodResolver(postSchema) as Resolver<PostFormType>,
      defaultValues,
      mode: 'onChange',
      reValidateMode: 'onChange',
   });

   const handleSuccess = () => {
      router.replace('/feed');
      queryClient.invalidateQueries({
         queryKey: ['posts', 'detail', post._id],
      });
      setEditMessage('Post updated successfully!');
   };

   const commitPostChanges = form.handleSubmit(async (values) => {
      const { files, success, message } = await fileSyncService({
         files: values.media,
         fileKeysToRemove,
         uploadFiles: uploadPostMedia,
      });

      const payload: PostFormType = { ...values, media: files };

      if (!success) {
         setEditMessage(message || 'Failed to update post. Please try again.');
         return;
      }

      updatePost(
         { id: post._id, ...payload },
         {
            onSuccess: handleSuccess,
            onError(error) {
               console.log(error.message);
            },
         }
      );
   });

   return {
      form,
      editMessage,
      commitPostChanges,
      isUploading,
      isUpdating,
   };
};
