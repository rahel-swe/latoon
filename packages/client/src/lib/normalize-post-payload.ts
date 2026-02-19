import type {
  PostFormType,
  PostType,
} from '@contracts/shared/types/post-types';
import type { AppFile } from '@contracts/shared/types/file-types';

export const normalizePostPayload = async ({
  values,
  media,
  uploadPostMedia,
  type,
}: {
  values: PostFormType;
  media: AppFile[];
  uploadPostMedia: (files: AppFile[]) => Promise<AppFile[] | null>;
  type: PostType;
}): Promise<PostFormType> => {
  const isNewMedia = (m: AppFile) => m.url.startsWith('blob');
  const existingMedia = media.filter((m) => !isNewMedia(m));
  const mediaToUpload = media.filter(isNewMedia);

  // Upload new media and get the resolved media list (including any that failed to upload)
  const resolvedMedia =
    mediaToUpload.length > 0
      ? ((await uploadPostMedia(mediaToUpload)) ?? [])
      : [];

  // Filter out any local media that failed to upload (i.e., those that still have blob URLs)
  const filteredLocalMedia = resolvedMedia.filter((m) => !isNewMedia(m));

  return {
    ...values,
    media: [...existingMedia, ...filteredLocalMedia],
    type,
  };
};
