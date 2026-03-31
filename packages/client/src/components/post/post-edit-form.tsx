"use client";

import PostForm from "./post-form";
import { usePostEditForm } from "@/src/hooks/use-post-edit";
import { Post } from "@contracts/shared/types/post-type";
import { useState } from "react";

const PostEditForm = ({ post }: { post: Post }) => {
  const [fileKeysToRemove, setFileKeysToRemove] = useState<string[]>([]);
  const { form, commitPostChanges, editMessage, isUploading, isUpdating } =
    usePostEditForm(post, fileKeysToRemove);

  return (
    <PostForm
      form={form}
      commitPostChanges={commitPostChanges}
      toastMessage={editMessage}
      isUploading={isUploading}
      isUpdating={isUpdating}
      onSetFileKeysToRemove={(key) =>
        setFileKeysToRemove((prev) => [...prev, key])
      }
    />
  );
};

export default PostEditForm;
