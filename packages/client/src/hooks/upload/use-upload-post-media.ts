import { useState, useCallback } from 'react';
import { uploadFile } from '@/src/services/file/upload-file-service';
import type { AppFile } from '@contracts/shared/types/entities-type';
import { APP_BUCKET, STORAGE_FOLDERS } from '@/src/lib/file/file-utils';

export const useUploadPostMedia = () => {
   const [isUploading, setIsUploading] = useState(false);

   const uploadPostMedia = useCallback(
      async (mediaFiles: AppFile[]): Promise<AppFile[] | null> => {
         if (!mediaFiles?.length) return null;

         setIsUploading(true);

         try {
            const results = await Promise.allSettled(
               mediaFiles.map((f) =>
                  uploadFile({
                     incomingFile: f,
                     bucket: APP_BUCKET,
                     storageFolder: STORAGE_FOLDERS.postsMedia,
                  })
               )
            );

            return mediaFiles.map((file, idx) => {
               const result = results[idx];

               if (result.status === 'fulfilled' && result.value.success) {
                  const uploaded = result.value.file;

                  // Return all not uploaded and uploaded files
                  return {
                     ...file,
                     ...uploaded,
                  };
               } else {
                  console.error(`Failed to upload file with key ${file.key}`);
                  return { ...file };
               }
            });
         } finally {
            setIsUploading(false);
         }
      },
      []
   );

   return { uploadPostMedia, isUploading };
};
