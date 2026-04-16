'use client';

import { uploadFile } from '@/src/services/file/upload-file-service';
import { useCallback, useState } from 'react';
import { STORAGE_FOLDERS } from '@/src/lib/file/file-utils';
import type { AppFile } from '@contracts/shared/types/entities-type';

export const useUploadServiceThumbnail = () => {
   const [isUploading, setIsUploading] = useState(false);
   const [hasError, setHasError] = useState(false);

   const uploadThumbnail = useCallback(
      async (files?: AppFile[] | null): Promise<AppFile[] | null> => {
         if (!files || files.length === 0) return null;

         setIsUploading(true);
         setHasError(false);

         try {
            const file = files[0];

            const result = await uploadFile({
               incomingFile: file,
               storageFolder: STORAGE_FOLDERS.servicesThumbnail,
            });

            if (!result.success) {
               setHasError(true);
               return null;
            }

            const uploadedFile = result.file;

            return [uploadedFile];
         } finally {
            setIsUploading(false);
         }
      },
      []
   );

   return {
      uploadThumbnail,
      isUploading,
      isError: hasError,
   };
};
