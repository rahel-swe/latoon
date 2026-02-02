import { generateFileKey, getFileExtension } from '@/lib/file-utils';
import { supabaseClient } from '@/lib/supabase-client';
import type { AppFile } from '@contracts/shared/types/post-types';

type UploadOptions = {
  files: AppFile[];
  fileKey?: string | null;
  overwriteFile?: boolean;
  bucket?: string;
  cacheTime?: string;
  onUpdate: (key: string, update: Partial<AppFile>) => void;
};

export const APP_BUCKET = 'app_files'; // generalized bucket

export const uploadFiles = async ({
  files,
  onUpdate,
  bucket = APP_BUCKET,
  cacheTime,
  fileKey,
  overwriteFile = false,
}: UploadOptions) => {
  if (!files || files.length === 0) return;

  await Promise.all(
    files.map(async (f) => {
      if (!f.file) {
        onUpdate?.(f.key, { status: 'failed' });
        throw new Error(`File messing for key: ${f.key}`);
      }

      onUpdate(f.key, { status: 'uploading' });

      const ext = getFileExtension(f.file?.name);
      const targetKey = overwriteFile
        ? (fileKey ??
          (() => {
            throw new Error('filePath required when overwriting');
          })())
        : generateFileKey(ext);

      const { error: uploadError, data: uploadData } =
        await supabaseClient.storage.from(bucket).upload(targetKey, f.file, {
          upsert: overwriteFile,
          cacheControl: cacheTime || '31536000',
        });

      if (uploadError) {
        onUpdate(f.key, { status: 'failed' });
        throw uploadError;
      }

      const { data: publicUrlData } = supabaseClient.storage
        .from(bucket)
        .getPublicUrl(targetKey);

      if (!publicUrlData.publicUrl) {
        onUpdate(f.key, { status: 'failed' });
        throw new Error(
          `Faild to get public Url for this file path: ${targetKey}`,
        );
      }

      if (f.url.startsWith('blob:')) URL.revokeObjectURL(f.url);

      const cacheBustedUrl = overwriteFile
        ? `${publicUrlData?.publicUrl}?v=${Date.now()}`
        : publicUrlData.publicUrl;

      onUpdate(f.key, {
        url: cacheBustedUrl,
        key: uploadData.path,
        file: undefined,
        status: 'uploaded',
      });
    }),
  );
};
