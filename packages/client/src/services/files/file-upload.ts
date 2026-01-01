import { supabaseClient } from '@/lib/supabase-client';
import type { AppFile } from 'shared';
import { toast } from 'sonner';
import { generateFileKey, getFileExtension } from './file-utils';

export const APP_BUCKET = 'app_files'; // generalized bucket

export const uploadFiles = async (
  files: AppFile[],
  bucket: string = APP_BUCKET,
  onUpdate: (key: string, update: Partial<AppFile>) => void
) => {
  if (!files || files.length === 0) return;

  await Promise.all(
    files.map(async (f) => {
      try {
        onUpdate(f.key, { status: 'uploading' });

        const ext = getFileExtension(f.file?.name);
        const filePath = generateFileKey(ext);

        const { error: uploadError } = await supabaseClient.storage
          .from(bucket)
          .upload(filePath, f.file);

        if (uploadError) {
          console.error('Upload error', uploadError);
          onUpdate(f.key, { status: 'failed' });
          return;
        }

        const { data: publicUrlData } = supabaseClient.storage
          .from(bucket)
          .getPublicUrl(filePath);

        const publicUrl = publicUrlData?.publicUrl;

        URL.revokeObjectURL(f.url);

        onUpdate(f.key, {
          url: publicUrl,
          key: filePath,
          file: undefined,
          status: 'uploaded',
        });
      } catch (error) {
        console.error('Unexpected upload error', error);
        toast.error('An unexpected error occurred during file upload.');
        onUpdate(f.key, { status: 'failed' });
      }
    })
  );
};
