import { AppFile } from '@contracts/shared/types/file-types';
import type {
  Post,
  PostStatus,
  PostType,
} from '@contracts/shared/types/post-types';

export const usePostFormInitialValues = ({
  mode,
  post,
  authorId,
  type,
  media,
}: {
  mode: 'new' | 'edit';
  post?: Post;
  authorId: string;
  type: PostType;
  media: AppFile[];
}) => {
  const initialValues = () => {
    if (mode === 'edit' && post)
      return {
        type,
        media: post?.media,
        content: post?.content,
        location: post.location ?? { latitude: 0, longitude: 0 },
        status: post.status,
        author: post!.author._id,
      };

    return {
      type,
      media,
      content: '',
      author: authorId,
      status: 'active' as PostStatus,
    };
  };

  return { initialValues };
};
