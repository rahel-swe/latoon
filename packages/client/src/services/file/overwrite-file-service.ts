import { supabaseClient } from '@/src/lib/supabase-client';
import { AppFile, FileType } from '@contracts/shared/types/entities-type';
import { APP_BUCKET, cacheBustedUrl } from '@/src/lib/file/file-utils';
import { FileOperationResult } from '@/src/types/file-entities';

type OverwriteFileParams = {
   fileKey: string;
   incomingFile: AppFile;
   type: FileType;
   bucket?: string;
};

export const overwriteFile = async ({
   fileKey,
   incomingFile,
   type,
   bucket = APP_BUCKET,
}: OverwriteFileParams): Promise<FileOperationResult> => {
   if (!incomingFile.file)
      return {
         success: false,
         file_key: incomingFile.key,
         error: `Missing file for key: ${incomingFile.key}`,
      };

   try {
      const { data: uploadData, error } = await supabaseClient.storage
         .from(bucket)
         .update(fileKey, incomingFile.file, {
            cacheControl: '36000',
            upsert: true,
         });

      if (error)
         return {
            success: false,
            file_key: incomingFile.key,
            error: `Failed to upload file: ${error.message}`,
         };

      const { data: publicUrlData } = supabaseClient.storage
         .from(bucket)
         .getPublicUrl(fileKey);

      const publicUrl = cacheBustedUrl(publicUrlData.publicUrl);

      if (!publicUrlData.publicUrl)
         return {
            success: false,
            file_key: incomingFile.key,
            error: `Failed to get public URL for file: ${fileKey}`,
         };

      if (incomingFile.url.startsWith('blob:'))
         URL.revokeObjectURL(incomingFile.url);

      return {
         success: true,
         file: {
            incomingFileKey: incomingFile.key,
            file: incomingFile.file,
            key: uploadData!.path,
            url: publicUrl,
            status: 'uploaded',
            type,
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
