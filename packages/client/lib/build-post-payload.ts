// utils/post-helpers.ts
import type {
  PostFormType,
  AppFile,
  PostType,
} from '@contracts/shared/types/post-types';

export const buildPostPayload = async ({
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
    type,
  };
};
