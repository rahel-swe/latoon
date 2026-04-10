"use client";

import { usePostCreate } from "@/src/hooks/use-post-create";
import PostForm from "./post-form";
import CreateHeader from "../create-header";

const PostCreateForm = () => {
  const { form, commitPostChanges, createMessage, isUploading, isCreating } =
    usePostCreate();

  const { isSubmitting, isDirty, isValid } = form.formState;

  return (
    <>
      <CreateHeader
        type={"post"}
        mode={"new"}
        disabled={!isDirty || !isValid}
        commitPostChanges={commitPostChanges}
        isSubmitting={isUploading || isCreating || isSubmitting}
      />
      <PostForm
        form={form}
        toastMessage={createMessage}
        isUploading={isUploading}
        isCreating={isCreating}
      />
    </>
  );
};

export default PostCreateForm;
