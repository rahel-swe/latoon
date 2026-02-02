import { uploadFiles } from '@/services/file/upload-file-service';
import { authClient } from '@/lib/auth-client';
import { optimizedAndPreview } from '@/lib/optimized-and-preview';
import { useState } from 'react';
import type { AppFile } from '@contracts/shared/types/post-types';

const AVATAR_BUCKET = 'avatars';

export const useUploadAvatar = () => {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (files: FileList | null) => {
    if (!files) return;

    setUploading(true);

    try {
      const { previews } = await optimizedAndPreview(files, 'avatar', 'image');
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
        fileKey: data!.user!.imageKey,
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
