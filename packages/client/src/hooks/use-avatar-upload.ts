import { authClient } from '@/lib/auth-client';
import { uploadFiles } from '@/services/files/file-upload';
import { optimizeImage } from '@/services/files/optimize-image';
import { useState } from 'react';
import type { AppFile } from 'shared';

const AVATAR_BUCKET = 'avatars';

export const useAvatarUpload = () => {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file?: File) => {
    if (!file) return;

    setUploading(true);

    try {
      const optimized = await optimizeImage(file);
      const finalFile =
        optimized instanceof File
          ? optimized
          : new File([optimized], file.name, { type: optimized.type });

      const appFile: AppFile = {
        key: `${crypto.randomUUID()}.jpg`,
        url: URL.createObjectURL(finalFile),
        file: finalFile,
        type: 'image',
        status: 'preview',
      };

      await uploadFiles([appFile], AVATAR_BUCKET, (key, update) => {
        if (appFile.key === key) {
          const updated = { ...appFile, ...update };

          authClient.updateUser({
            image: updated.url,
          });
        }
      });
    } catch (err) {
      console.error('Avatar upload failed', err);
    } finally {
      setUploading(false);
    }
  };

  return { handleUpload, uploading };
};
