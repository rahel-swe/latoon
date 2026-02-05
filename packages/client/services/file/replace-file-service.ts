import { supabaseClient } from '@/lib/supabase-client';
import { AppFile, FileType } from '@contracts/shared/types/post-types';
import { APP_BUCKET, cacheBustedUrl } from '@/lib/file/file-utils';
import { ReturnFileType } from '@/types/file-types';

type ReplaceFileParams = {
  fileKey: string;
  bucket?: string;
  type: FileType;
  incomingFile: AppFile;
};

export const replaceFileInBucket = async ({
  bucket,
  fileKey,
  incomingFile,
  type,
}: ReplaceFileParams): Promise<ReturnFileType> => {
  if (!bucket) bucket = APP_BUCKET;

  if (!incomingFile?.file) throw new Error(`Missing file for key: ${fileKey}`);

  const { data: uploadData, error: uploadError } = await supabaseClient.storage
    .from(bucket)
    .update(fileKey, incomingFile.file, {
      cacheControl: '36000',
      upsert: true,
    });

  if (uploadError)
    throw new Error(
      `Failed to overwrite file "${fileKey}" in bucket "${bucket}": ${uploadError.message}`,
    );

  if (incomingFile.url.startsWith('blob:'))
    URL.revokeObjectURL(incomingFile.url);

  const { data: publicUrlData } = supabaseClient.storage
    .from(bucket)
    .getPublicUrl(fileKey);

  const publicUrl = cacheBustedUrl(publicUrlData.publicUrl);

  return {
    incomingFileKey: incomingFile.key,
    file: incomingFile.file,
    key: uploadData.path,
    url: publicUrl,
    status: 'uploaded',
    type,
  };
};
