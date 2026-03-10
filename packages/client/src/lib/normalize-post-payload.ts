import type { PostFormType } from "@contracts/shared/types/post-type";
import type { AppFile } from "@contracts/shared/types/entities-type";
import { toast } from "@latoon/ui/components/sonner";
import { APP_BUCKET } from "./file/file-utils";
import { removeFilesFromSupabase } from "../services/file/remove-file-service";

export const normalizePostPayload = async ({
  payload,
  fileKeysToRemove,
  uploadPostMedia,
}: {
  payload: PostFormType;
  fileKeysToRemove?: string[];
  uploadPostMedia: (files: AppFile[]) => Promise<AppFile[] | null>;
}): Promise<PostFormType> => {
  const media = payload.media;

  if (!media) {
    toast.info("Media not exist to upload");
    return { ...payload };
  }

  // Remove files on submit from storage too while the preview files controll react field array
  if (fileKeysToRemove && fileKeysToRemove.length > 0)
    await removeFilesFromSupabase(
      APP_BUCKET + "/posts_media",
      fileKeysToRemove,
    );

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
    ...payload,
    media: [...existingMedia, ...filteredLocalMedia],
    type: payload.event ? payload.type : undefined,
    status: payload.event ? payload.status : undefined,
  };

  return {
    ...normalizedPayload,
  };
};
