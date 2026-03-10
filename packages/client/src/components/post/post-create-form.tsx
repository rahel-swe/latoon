"use client";

import { usePostCreate } from "@/src/hooks/use-post-create";
import PostForm from "./post-form";

const PostCreateForm = () => {
  const { form, commitPostChanges, isUploading, isCreating } = usePostCreate();

  return (
    <PostForm
      form={form}
      commitPostChanges={commitPostChanges}
      isUploading={isUploading}
      isCreating={isCreating}
    />
  );
};

export default PostCreateForm;
