import { APP_BUCKET } from '@/src/lib/file/file-utils';
import type { AppFile } from '@contracts/shared/types/entities-type';
import { removeFilesFromSupabase } from './remove-file-service';

type SyncParams = {
   files?: AppFile[];
   fileKeysToRemove?: string[];
   uploadFiles: (files: AppFile[]) => Promise<AppFile[] | null>;
};

type SyncResult = {
   files: AppFile[];
   success: boolean;
   message?: string;
};

export const fileSyncService = async ({
   files,
   fileKeysToRemove,
   uploadFiles,
}: SyncParams): Promise<SyncResult> => {
   // 1. remove deleted files from storage
   if (fileKeysToRemove && fileKeysToRemove.length > 0) {
      const { success, error } = await removeFilesFromSupabase(
         APP_BUCKET,
         fileKeysToRemove
      );

      console.log(fileKeysToRemove);

      if (!success) {
         return {
            files: files ?? [],
            success,
            message: error,
         };
      }
   }

   if (!files || !files.length)
      return {
         files: [],
         success: true,
         message: 'No files to process',
      };

   // 2. split existing vs new
   const isNewFile = (f: AppFile) => f.url.startsWith('blob');

   const existingFiles = files.filter((f) => !isNewFile(f));
   const filesToUpload = files.filter(isNewFile);

   // 3. upload new files
   const uploaded =
      filesToUpload.length > 0
         ? ((await uploadFiles(filesToUpload)) ?? [])
         : [];

   // 4. remove failed uploads (still blob)
   const validUploaded = uploaded.filter((f) => !isNewFile(f));

   return {
      files: [...existingFiles, ...validUploaded],
      success: true,
   };
};
