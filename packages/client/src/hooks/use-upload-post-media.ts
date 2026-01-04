import { useState, useCallback } from 'react';
import { uploadFiles } from '@/services/upload-file-service';
import { usePostDraftStore } from '@/store/post-draft-store';
import type { AppFile } from 'shared';

export const useUploadPostMedia = () => {
  const [uploading, setUploading] = useState(false);
  const { updateMedia } = usePostDraftStore();

  const uploadPostMedia = useCallback(
    async (mediaFiles: AppFile[]): Promise<AppFile[] | null> => {
      console.log('benfor');

      if (!mediaFiles?.length) return null;
      console.log('after');

      setUploading(true);
      let updatedMedia = [...mediaFiles];

      try {
        await uploadFiles({
          files: mediaFiles,
          onUpdate(key, update) {
            updateMedia(key, update);

            updatedMedia = updatedMedia.map((f) =>
              f.key === key ? { ...f, ...update } : f
            );
          },
        });

        return updatedMedia;
      } finally {
        setUploading(false);
      }
    },
    [updateMedia]
  );

  return { uploadPostMedia, uploading };
};
