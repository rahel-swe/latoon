import {
   APP_BUCKET,
   generateFileKey,
   getFileExtension,
   StorageFolders,
} from '@/src/lib/file/file-utils';
import { supabaseClient } from '@/src/lib/supabase-client';
import { FileOperationResult } from '@/src/types/file-entities';
import type {
   AppFile,
   FileStatus,
} from '@contracts/shared/types/entities-type';

type UploadFileParams = {
   incomingFile: AppFile;
   bucket?: string;
   storageFolder: StorageFolders;
   cacheTime?: string;
};

export const uploadFile = async ({
   incomingFile,
   bucket = APP_BUCKET,
   storageFolder,
   cacheTime = '31536000',
}: UploadFileParams): Promise<FileOperationResult> => {
   if (!incomingFile.file)
      return {
         success: false,
         file_key: incomingFile.key,
         error: `Missing file for key: ${incomingFile.key}`,
      };

   try {
      const ext = getFileExtension(incomingFile.file?.name);
      const targetKey = generateFileKey(ext);
      const filePath = `${storageFolder}/${targetKey}`;

      const { error, data: uploadData } = await supabaseClient.storage
         .from(bucket)
         .upload(filePath, incomingFile.file, {
            cacheControl: cacheTime,
         });

      if (error)
         return {
            success: false,
            file_key: incomingFile.key,
            error: `Failed to upload file: ${error.message}`,
         };

      const { data: publicUrlData } = supabaseClient.storage
         .from(bucket)
         .getPublicUrl(filePath);

      if (!publicUrlData.publicUrl)
         return {
            success: false,
            file_key: incomingFile.key,
            error: `Failed to get public URL for file: ${targetKey}`,
         };

      if (incomingFile.url.startsWith('blob:'))
         URL.revokeObjectURL(incomingFile.url);

      return {
         success: true,
         file: {
            incomingFileKey: incomingFile.key,
            url: publicUrlData.publicUrl,
            key: uploadData!.path,
            status: 'uploaded' as FileStatus,
            file: undefined,
            type: incomingFile.type,
         },
      };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
   } catch (error: any) {
      return {
         success: false,
         file_key: incomingFile.key,
         error:
            error.message || 'An unexpected error occurred during file upload.',
      };
   }
};
