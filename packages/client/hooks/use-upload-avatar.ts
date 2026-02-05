import { uploadFiles } from '@/services/file/upload-file-service';
import { authClient } from '@/lib/auth-client';
import { optimizedAndPreview } from '@/lib/file/optimized-and-preview';
import { useState } from 'react';
import type { AppFile } from '@contracts/shared/types/post-types';
import { replaceFileInBucket } from '@/services/file/replace-file-service';
import { AVATAR_BUCKET } from '@/lib/file/file-utils';

export const useUploadAvatar = () => {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (files: FileList | null) => {
    if (!files) return;

    setUploading(true);

    try {
      const { previews } = await optimizedAndPreview(files, 'avatar', 'image');
      const avatarFile = previews[0];

      const handleUpdate = async (key: string, update: Partial<AppFile>) => {
        if (previews[0].key === key) {
          const updated = { ...previews[0], ...update };

          await authClient.updateUser({
            image: updated.url,
            imageKey: update.key,
          });
        }
      };

      const { data } = await authClient.getSession();

      const isImageExist = data?.user.imageKey ? true : false;

      const { file, incomingFileKey, key, status, type, url } =
        await replaceFileInBucket({
          incomingFile: avatarFile,
          bucket: AVATAR_BUCKET,
          type: 'image',
          fileKey: data!.user.imageKey!,
        });

      await handleUpdate(incomingFileKey, { file, key, status, type, url });
    } catch (err) {
      console.error('Avatar upload failed', err);
    } finally {
      setUploading(false);
    }
  };

  return { handleUpload, uploading };
};
