import type { PostFormType } from "@contracts/shared/types/post-types";
import type { AppFile } from "@contracts/shared/types/entities-type";
import { toast } from "@latoon/ui/components/sonner";

export const normalizePostPayload = async ({
  values,
  uploadPostMedia,
}: {
  values: PostFormType;
  uploadPostMedia: (files: AppFile[]) => Promise<AppFile[] | null>;
}): Promise<PostFormType> => {
  const media = values.media;

  if (!media) {
    toast.info("Media not exist to upload");
    return { ...values };
  }

  const isMediaNew = (m: AppFile) => m.url.startsWith("blob");

  const existingMedia = media.filter((m) => !isMediaNew(m));
  const mediaToUpload = media.filter(isMediaNew);

  // Upload new media and get the resolved media list (including any that failed to upload)
  const resolvedMedia =
    mediaToUpload.length > 0
      ? ((await uploadPostMedia(mediaToUpload)) ?? [])
      : [];

  // Filter out any local media that failed to upload (i.e., those that still have blob URLs)
  const filteredLocalMedia = resolvedMedia.filter((m) => !isMediaNew(m));

  // make undefined type and status if event was false
  const normalizedPayload: PostFormType = {
    ...values,
    media: [...existingMedia, ...filteredLocalMedia],
    type: values.event ? values.type : undefined,
    status: values.event ? values.status : undefined,
  };

  return {
    ...normalizedPayload,
  };
};
