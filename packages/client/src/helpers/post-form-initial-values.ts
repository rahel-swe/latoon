import type { POST_TYPE_CONFIG } from '@/config/post-type-config';
import type { AppFile, Post, PostType } from 'shared';

export const postFormInitialValues = ({
  mode,
  postConfig,
  post,
  authorId,
  type,
  media,
}: {
  mode: 'new' | 'edit';
  postConfig: (typeof POST_TYPE_CONFIG)[keyof typeof POST_TYPE_CONFIG];
  post?: Post;
  authorId: string;
  type: PostType;
  media: AppFile[];
}) => {
  const initialReward =
    postConfig.reward && mode === 'edit'
      ? (post?.reward ?? undefined)
      : undefined;

  const initialLocation =
    postConfig.location && mode === 'edit'
      ? (post?.locationUrl ?? undefined)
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
