"use client";

import { usePostCreate } from "@/src/hooks/use-post-create";
import PostForm from "./post-form";

const PostCreateForm = () => {
  const { form, commitPostChanges, createMessage, isUploading, isCreating } =
    usePostCreate();

  return (
    <PostForm
      form={form}
      commitPostChanges={commitPostChanges}
      toastMessage={createMessage}
      isUploading={isUploading}
      isCreating={isCreating}
    />
  );
};

export default PostCreateForm;
