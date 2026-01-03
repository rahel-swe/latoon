import { previewFiles } from '@/helpers/file-preview';
import { uploadFiles } from '@/helpers/file-upload';
import { optimizeImage } from '@/helpers/optimize-image';
import { authClient } from '@/lib/auth-client';
import { useState } from 'react';
import type { AppFile } from 'shared';

const AVATAR_BUCKET = 'avatars';

export const useAvatarUpload = () => {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (files: FileList | null) => {
    if (!files) return;

    setUploading(true);

    try {
      const optimizedFile = await optimizeImage(files[0], 'avatar');
      const { previews } = previewFiles([optimizedFile], 'image');

      const avatarFile = previews[0];

      const handleUpdate = (key: string, update: Partial<AppFile>): void => {
        if (previews[0].key === key) {
          const updated = { ...previews[0], ...update };

          authClient.updateUser({
            image: updated.url,
            imageKey: update.key,
          });
        }
      };

      const { data } = await authClient.getSession();

      const isImageExist = data?.user.imageKey ? true : false;

      await uploadFiles({
        files: [avatarFile],
        bucket: AVATAR_BUCKET,
        overwriteFile: isImageExist,
        fileKey: data?.user?.imageKey,
        onUpdate: handleUpdate,
      });
    } catch (err) {
      console.error('Avatar upload failed', err);
    } finally {
      setUploading(false);
    }
  };

  return { handleUpload, uploading };
};
