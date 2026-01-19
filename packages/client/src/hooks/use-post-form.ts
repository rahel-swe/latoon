import { useForm, type Resolver } from 'react-hook-form';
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

  useEffect(() => {
    if (mode === 'edit' && post)
      usePostDraftStore.setState({
        media: post.media ?? [],
        editPostId: post._id ?? '',
      });
    else if (mode === 'new')
      usePostDraftStore.setState({
        media: [],
      });
  }, [mode, post]);

  const getInitialValues = () => {
    const initialReward =
      postConfig.reward && mode === 'edit'
        ? post?.reward ?? undefined
        : undefined;

    const initialLocation =
      postConfig.reward && mode === 'edit'
        ? post?.locationUrl ?? undefined
        : undefined;

    if (mode === 'edit' && post)
      return {
        type,
        media: post?.media,
        content: post?.content,
        locationUrl: initialLocation,
        category: post?.category ?? postConfig.defaultCategory,
        status: postConfig?.defaultStatus,
        author: post!.author._id,
        reward: initialReward,
      };

    return {
      type,
      media,
      content: '',
      author: authorId,
      locationUrl: initialLocation,
      category: postConfig?.defaultCategory,
      status: postConfig?.defaultStatus,
      reward: initialReward,
    };
  };

  const form = useForm<PostFormType>({
    // this is becuase of z.coerce.number()
    resolver: zodResolver(postSchema) as Resolver<PostFormType>,
    defaultValues: getInitialValues(),
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset({
      ...form.getValues(),
      media,
      type,
      category: postConfig.defaultCategory,
      status: postConfig.defaultStatus,
    });
  }, [form, media, postConfig, type]);

  const submitPost = async (values: PostFormType) => {
    const payload = await buildPostPayload({
      values,
      media,
      uploadPostMedia,
      type,
    });

    if (mode === 'new') {
      createPost(payload as PostFormType, {
        onSuccess: () => {
          resetDraft();
          navigate('/feed', { replace: true, viewTransition: true });
        },
      });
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
          },
        }
      );
  };

  return {
    form,
    submitPost,
    isSubmitting: uploading || creating || updating,
    postTypeConfig: postConfig,
  };
}
