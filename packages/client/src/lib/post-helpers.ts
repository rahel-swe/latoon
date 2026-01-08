// utils/post-helpers.ts
import { type PostFormType, type AppFile } from 'shared';

export function buildPostPayload({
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
  type: string;
}) {
  // Split media into existing vs new
  const existingMedia = media.filter((m) => !m.url.startsWith('blob'));
  const newMedia = media.filter((m) => m.url.startsWith('blob'));

  return (async () => {
    const uploadedNewMedia = await uploadPostMedia(newMedia);

    return {
      ...values,
      media: [...existingMedia, ...(uploadedNewMedia ?? [])],
      locationUrl,
      author,
      type,
    };
  })();
}
