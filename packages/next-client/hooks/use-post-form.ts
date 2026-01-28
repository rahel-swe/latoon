import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  postSchema,
  type Post,
  type PostFormType,
  type PostType,
} from 'contracts';
import { useNavigate } from 'react-router-dom';
import { useUploadPostMedia } from '@/hooks/use-upload-post-media';
import {
  useCreatePostMutation,
  useUpdatePostMutation,
} from '@/queries/posts-queries';
import { usePostDraftStore } from '@/store/post-draft-store';
import { buildPostPayload } from '@/lib/build-post-payload';
import { POST_TYPE_CONFIG } from '@/config/post-type-config';
import { useEffect, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { usePostFormInitialValues } from '@/hooks/use-post-form-initial-values';

export function usePostForm({
  mode,
  post,
  type,
  authorId,
}: {
  authorId: string;
  mode: 'new' | 'edit';
  post?: Post;
  type: PostType;
}) {
  const navigate = useNavigate();
  const { media, resetDraft } = usePostDraftStore();
  const { uploadPostMedia, uploading } = useUploadPostMedia();
  const { mutate: createPost, isPending: creating } = useCreatePostMutation();
  const { mutate: updatePost, isPending: updating } = useUpdatePostMutation();
  const queryClient = useQueryClient();
  const postConfig = useMemo(() => POST_TYPE_CONFIG[type], [type]);
  const { initialValues } = usePostFormInitialValues({
    authorId,
    media,
    mode,
    post,
    postConfig,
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
      usePostDraftStore.setState({
        media: post.media ?? [],
      });
    else if (mode === 'new')
      usePostDraftStore.setState({
        media: [],
      });
  }, [mode, post]);

  // reset form with media and default data changes
  useEffect(() => {
    form.reset(
      {
        media,
        type,
        category: postConfig.defaultCategory,
        status: postConfig.defaultStatus,
      },
      { keepValues: true },
    );
  }, [form, media, postConfig, type]);

  const submitPost = async (values: PostFormType) => {
    const payload = await buildPostPayload({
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
            navigate('/feed', { replace: true, viewTransition: true });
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
            navigate('/feed', { replace: true, viewTransition: true });
            resetDraft();
          },
        },
      );
  };

  return {
    form,
    submitPost,
    isSubmitting: uploading || creating || updating,
    postTypeConfig: postConfig,
  };
}
