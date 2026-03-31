import type { PostFormType } from "@contracts/shared/types/post-type";
import type { AppFile } from "@contracts/shared/types/entities-type";
import { APP_BUCKET } from "../lib/file/file-utils";
import { removeFilesFromSupabase } from "../services/file/remove-file-service";

type NormalizeParams = {
  payload: PostFormType;
  fileKeysToRemove?: string[];
  uploadPostMedia: (files: AppFile[]) => Promise<AppFile[] | null>;
};

type ReturnNormalize = {
  payload: PostFormType;
  success: boolean;
  message?: string;
};

export const useNormalizePostPayload = () => {
  const normalizePostPayload = async ({
    payload,
    fileKeysToRemove,
    uploadPostMedia,
  }: NormalizeParams): Promise<ReturnNormalize> => {
    const media = payload.media;

    if (!media)
      return {
        payload: { ...payload },
        success: true,
        message: "No media to upload",
      };

    // Remove files on submit from storage too while the preview files controll react field array
    if (fileKeysToRemove && fileKeysToRemove.length > 0) {
      const { success, error } = await removeFilesFromSupabase(
        APP_BUCKET,
        fileKeysToRemove,
      );
      if (!success)
        return {
          payload: { ...payload },
          success,
          message: error,
        };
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
      ...payload,
      media: [...existingMedia, ...filteredLocalMedia],
    };

    return {
      payload: { ...normalizedPayload },
      success: true,
    };
  };

  return normalizePostPayload;
};
