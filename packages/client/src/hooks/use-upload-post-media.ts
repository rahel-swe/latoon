import { useState, useCallback } from 'react';
import { uploadFile } from '@/src/services/file/upload-file-service';
import { useFileDraftStore } from '@/src/store/file-draft-store';
import type { AppFile } from '@contracts/shared/types/file-types';
import { APP_BUCKET } from '../lib/file/file-utils';

export const useUploadPostMedia = () => {
  const [isUploading, setIsUploading] = useState(false);
  const { updateFile } = useFileDraftStore();

  const uploadPostMedia = useCallback(
    async (mediaFiles: AppFile[]): Promise<AppFile[] | null> => {
      if (!mediaFiles?.length) return null;

      setIsUploading(true);

      try {
        const results = await Promise.allSettled(
          mediaFiles.map((f) => uploadFile(f, APP_BUCKET + '/posts_media')),
        );

        return mediaFiles.map((file, idx) => {
          const result = results[idx];

          if (result.status === 'fulfilled' && result.value.success) {
            const uploaded = result.value.file;

            updateFile(uploaded.incomingFileKey, {
              url: uploaded.url,
              key: uploaded.key,
              file: file.file, // Clear the file reference after upload
              type: uploaded.type,
              status: 'uploaded',
            });

            return {
              ...file,
              ...uploaded,
            };
          } else {
            console.error(
              `Failed to upload file with key ${file.key}: ${
                result.status === 'fulfilled'
                  ? result.value.success
                    ? 'Unexpected success case without error'
                    : result.value.error
                  : result.reason instanceof Error
                    ? result.reason.message
                    : String(result.reason)
              }`,
            );

            updateFile(file.key, file);
            return { ...file };
          }
        });
      } finally {
        setIsUploading(false);
      }
    },
    [updateFile],
  );

  return { uploadPostMedia, isUploading };
};
