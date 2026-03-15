"use client";

import { useUploadPostMedia } from "@/src/hooks/upload/use-upload-post-media";
import { normalizePostPayload } from "@/src/lib/normalize-post-payload";
import { useUpdatePostMutation } from "@/src/queries/posts-query";
import { postSchema } from "@contracts/shared/schemas/post-schema";
import type { Post, PostFormType } from "@contracts/shared/types/post-type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { type Resolver, useForm } from "react-hook-form";
import { useRouter as useNextIntlRouter } from "@/src/i18n/navigation";
import { useRouter } from "@bprogress/next/app";

export const usePostEditForm = (post: Post, fileKeysToRemove: string[]) => {
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });
  const { uploadPostMedia, isUploading } = useUploadPostMedia();
  const { mutate: updatePost, isPending: isUpdating } = useUpdatePostMutation();
  const queryClient = useQueryClient();

  const defaultValues: PostFormType = {
    event: post.event,
    type: post.type,
    media: post.media,
    content: post.content,
    location: post.location,
    status: post.status ?? "active",
  };

  const form = useForm<PostFormType>({
    resolver: zodResolver(postSchema) as Resolver<PostFormType>,
    defaultValues,
    mode: "onChange",
  });

  const handleSuccess = () => {
    router.replace("/feed");
    queryClient.invalidateQueries({ queryKey: ["posts", "detail", post._id] });
  };

  const commitPostChanges = form.handleSubmit(async (values) => {
    const payload = await normalizePostPayload({
      payload: values,
      fileKeysToRemove,
      uploadPostMedia,
    });

    updatePost(
      { id: post._id, ...payload },
      {
        onSuccess: handleSuccess,
        onError(error) {
          console.log(error.message);
        },
      },
    );
  });

  return {
    form,
    commitPostChanges,
    isUploading,
    isUpdating,
  };
};
