import { useState, useCallback } from 'react';
import { uploadFiles } from '@/services/file/upload-file-service';
import { usePostDraftStore } from '@/store/post-draft-store';
import type { AppFile } from '@contracts/shared/types/post-types';

export const useUploadPostMedia = () => {
  const [uploading, setUploading] = useState(false);
  const { updateMedia } = usePostDraftStore();

  const uploadPostMedia = useCallback(
    async (mediaFiles: AppFile[]): Promise<AppFile[] | null> => {
      if (!mediaFiles?.length) return null;

      setUploading(true);
      let updatedMedia = [...mediaFiles];

      try {
        await uploadFiles({
          files: mediaFiles,
          onUpdate(key, update) {
            updateMedia(key, update);

            updatedMedia = updatedMedia.map((f) =>
              f.key === key ? { ...f, ...update } : f,
            );
          },
        });

        return updatedMedia;
      } finally {
        setUploading(false);
      }
    },
    [updateMedia],
  );

  return { uploadPostMedia, uploading };
};
