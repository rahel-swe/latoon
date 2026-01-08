// utils/post-helpers.ts
import { type PostFormType, type AppFile, type PostType } from 'shared';

export const buildPostPayload = async ({
  values,
  media,
  uploadPostMedia,
  locationUrl,
  author,
  type,
}: {
  values: PostFormType;
  media: AppFile[];
  uploadPostMedia: (files: AppFile[]) => Promise<AppFile[] | null>;
  locationUrl?: string;
  author?: string;
  type: PostType;
}): Promise<PostFormType> => {
  // Split media into existing vs new
  const isNew = (m: AppFile) => m.url.startsWith('blob');
  const existingMedia = media.filter((m) => !isNew(m));
  const newMedia = media.filter(isNew);

  let uploadedNewMedia: AppFile[] | null = [];

  try {
    const result = await uploadPostMedia(newMedia);
    uploadedNewMedia = result ?? [];
  } catch (err) {
    uploadedNewMedia = [];
    console.log(err);
  }

  return {
    ...values,
    media: [...existingMedia, ...(uploadedNewMedia ?? [])],
    locationUrl,
    author,
    type,
  };
};
