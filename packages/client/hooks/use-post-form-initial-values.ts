import type { POST_TYPE_CONFIG } from '@/config/post-type-config';
import type {
  AppFile,
  Post,
  PostType,
} from '@contracts/shared/types/post-types';

export const usePostFormInitialValues = ({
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
  const initialValues = () => {
    const initialReward =
      postConfig.reward && mode === 'edit'
        ? (post?.reward ?? undefined)
        : undefined;

    const initialLocation =
      postConfig.location && mode === 'edit'
        ? (post?.location ?? undefined)
        : undefined;

    if (mode === 'edit' && post)
      return {
        type,
        media: post?.media,
        content: post?.content,
        location: initialLocation,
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
      location: initialLocation,
      category: postConfig?.defaultCategory,
      status: postConfig?.defaultStatus,
      reward: initialReward,
    };
  };

  return { initialValues };
};
