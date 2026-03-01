'use client';

import PostForm from './post-form';
import { usePostEditForm } from '@/src/hooks/use-post-edit';
import { Post } from '@contracts/shared/types/post-types';

const PostEditForm = ({ post }: { post: Post }) => {
  const { form, commitPostChanges, isUploading, isUpdating } =
    usePostEditForm(post);

  return (
    <PostForm
      form={form}
      commitPostChanges={commitPostChanges}
      isUploading={isUploading}
      isUpdating={isUpdating}
    />
  );
};

export default PostEditForm;
