import type {
  PostFormType,
  AppFile,
  PostType,
} from '@contracts/shared/types/post-types';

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

  const resolvedMedia =
    mediaToUpload.length > 0
      ? ((await uploadPostMedia(mediaToUpload)) ?? [])
      : [];

  return {
    ...values,
    media: [...existingMedia, ...resolvedMedia],
    type,
  };
};
