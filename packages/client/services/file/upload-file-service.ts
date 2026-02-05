import {
  APP_BUCKET,
  generateFileKey,
  getFileExtension,
} from '@/lib/file/file-utils';
import { supabaseClient } from '@/lib/supabase-client';
import { ReturnFileType } from '@/types/file-types';
import type { AppFile, FileStatus } from '@contracts/shared/types/post-types';

type UploadOptions = {
  files: AppFile[];
  bucket?: string;
  cacheTime?: string;
};

export const uploadFiles = async ({
  files,
  bucket,
  cacheTime,
}: UploadOptions): Promise<ReturnFileType[] | undefined> => {
  if (!files || files.length === 0) return;

  if (!bucket) bucket = APP_BUCKET;

  const allFiles = files.map(async (incomingFile) => {
    if (!incomingFile.file)
      throw new Error(`File messing for key: ${incomingFile.key}`);

    const ext = getFileExtension(incomingFile.file?.name);
    const targetKey = generateFileKey(ext);

    const { error: uploadError, data: uploadData } =
      await supabaseClient.storage
        .from(bucket)
        .upload(targetKey, incomingFile.file, {
          cacheControl: cacheTime || '31536000',
        });

    if (uploadError) throw uploadError;

    const { data: publicUrlData } = supabaseClient.storage
      .from(bucket)
      .getPublicUrl(targetKey);

    if (!publicUrlData.publicUrl)
      throw new Error(
        `Faild to get public Url for this file path: ${targetKey}`,
      );

    if (incomingFile.url.startsWith('blob:'))
      URL.revokeObjectURL(incomingFile.url);

    return {
      incomingFileKey: incomingFile.key,
      url: publicUrlData.publicUrl,
      key: uploadData.path,
      status: 'uploaded' as FileStatus,
      file: undefined,
      type: incomingFile.type,
    };
  });

  return Promise.all(allFiles);
};
