import { supabaseClient } from '@/lib/supabase-client';
import {
  AppFile,
  FileState,
  FileType,
} from '@contracts/shared/types/post-types';
import { APP_BUCKET, cacheBustedUrl } from '@/lib/file/file-utils';

type ReplaceFileParams = {
  fileKey: string;
  bucket?: string;
  type: FileType;
  incomingFile: AppFile;
};

type ReplaceFileReturnType = {
  type: FileType;
  file: File;
  incomingFileKey: string;
  status: FileState;
  key: string;
  url: string;
};

export const replaceFileInBucket = async ({
  bucket,
  fileKey,
  incomingFile,
  type,
}: ReplaceFileParams): Promise<ReplaceFileReturnType> => {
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
