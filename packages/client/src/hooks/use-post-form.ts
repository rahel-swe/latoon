import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  postSchema,
  type Post,
  type PostFormType,
  type PostType,
} from 'shared';
import { useNavigate } from 'react-router-dom';
import { useUploadPostMedia } from '@/hooks/use-upload-post-media';
import {
  useCreatePostMutation,
  useUpdatePostMutation,
} from '@/queries/posts-queries';
import { usePostDraftStore } from '@/store/post-draft-store';
import { buildPostPayload } from '@/lib/post-helpers';
import { POST_TYPE_CONFIG } from '@/config/post-type-config';
import { useEffect, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';

export function usePostForm({
  mode,
  post,
  type,
}: {
  mode: 'new' | 'edit';
  post?: Post;
  type: PostType;
}) {
  const navigate = useNavigate();
  const { media, locationUrl, resetDraft, author } = usePostDraftStore();
  const { uploadPostMedia, uploading } = useUploadPostMedia();
  const { mutate: createPost, isPending: creating } = useCreatePostMutation();
  const { mutate: updatePost, isPending: updating } = useUpdatePostMutation();
  const queryClient = useQueryClient();
  const postTypeConfig = useMemo(() => POST_TYPE_CONFIG[type], [type]);

  const defaultValuesBasedOnMode: PostFormType =
    mode === 'edit' && !!post
      ? {
          type,
          media: post?.media,
          content: post?.content,
          locationUrl: post?.locationUrl,
          category: post?.category ?? postTypeConfig.defaultCategory,
          status: postTypeConfig?.defaultStatus,
          reward: post?.reward,
        }
      : {
          type,
          media,
          content: '',
          locationUrl,
          reward: 0,
          category: postTypeConfig?.defaultCategory,
          status: postTypeConfig?.defaultStatus,
        };

  const form = useForm<PostFormType>({
    resolver: zodResolver(postSchema),
    defaultValues: defaultValuesBasedOnMode,
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset({
      ...form.getValues(),
      media,
      category: postTypeConfig.defaultCategory,
      status: postTypeConfig.defaultStatus,
    });
  }, [form, media, postTypeConfig]);

  const pickQueryByMode = (payload: PostFormType) => {
    if (mode === 'new') {
      createPost(payload as PostFormType, {
        onSuccess: () => {
          resetDraft();
          navigate('/home', { replace: true, viewTransition: true });
        },
      });
      return;
    } else if (post?._id)
      updatePost(
        {
          id: post?._id,
          ...payload,
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ['posts', 'detail', post?._id],
            });
            navigate('/home', { replace: true, viewTransition: true });
          },
        }
      );
  };

  const handleSubmit = async (values: PostFormType) => {
    const payload = await buildPostPayload({
      values,
      media,
      uploadPostMedia,
      locationUrl,
      author,
      type,
    });

    pickQueryByMode(payload);
  };

  return {
    form,
    handleSubmit,
    isSubmitting: uploading || creating || updating,
    postTypeConfig,
  };
}
