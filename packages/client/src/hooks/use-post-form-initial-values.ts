import type { Post, PostStatus } from '@contracts/shared/types/post-types';
import { useMemo } from 'react';

export const usePostFormInitialValues = ({
  mode,
  post,
  authorId,
}: {
  mode: 'new' | 'edit';
  post?: Post;
  authorId: string;
}) => {
  const initialValues = useMemo(() => {
    if (mode === 'edit' && post) {
      return {
        type: post.type,
        media: post.media,
        content: post.content,
        location: post.location ?? { longitude: null, latitude: null },
        status: post.status,
        author: post.author._id,
      };
    }

    return {
      author: authorId,
      status: 'active' as PostStatus,
      location: { longitude: null, latitude: null },
    };
  }, [mode, post, authorId]);

  return { initialValues };
};
