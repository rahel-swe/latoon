import type { POST_TYPE_CONFIG } from '@/src/config/post-type-config';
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
    const initialLocation = postConfig.location
      ? mode === 'edit'
        ? (post?.location ?? undefined)
        : { latitude: 0, longitude: 0 }
      : undefined;

    if (mode === 'edit' && post)
      return {
        type,
        media: post?.media,
        content: post?.content,
        location: initialLocation,
        status: postConfig?.defaultStatus,
        author: post!.author._id,
      };

    return {
      type,
      media,
      content: '',
      author: authorId,
      status: postConfig?.defaultStatus,
    };
  };

  return { initialValues };
};
