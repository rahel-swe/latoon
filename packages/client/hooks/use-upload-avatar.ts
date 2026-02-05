import { uploadFiles } from '@/services/file/upload-file-service';
import { authClient } from '@/lib/auth-client';
import { optimizedAndPreview } from '@/lib/file/optimized-and-preview';
import { useState } from 'react';
import { replaceFileInBucket } from '@/services/file/replace-file-service';
import { AVATAR_BUCKET } from '@/lib/file/file-utils';

export const useUploadAvatar = () => {
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (files: FileList | null) => {
    if (!files) return;

    setIsUploading(true);

    try {
      const { previews } = await optimizedAndPreview(files, 'avatar', 'image');
      const { data } = await authClient.getSession();

      const avatarFile = previews[0];
      const isImageExist = data?.user.imageKey ? true : false;

      const handleUpdate = async (key: string, url: string) =>
        await authClient.updateUser({
          image: url,
          imageKey: key,
        });

      const { key, url } = await replaceFileInBucket({
        incomingFile: avatarFile,
        bucket: AVATAR_BUCKET,
        type: 'image',
        fileKey: data!.user.imageKey!,
      });

      await handleUpdate(key, url);
    } catch (err) {
      console.error('Avatar upload failed', err);
    } finally {
      setIsUploading(false);
    }
  };

  return { handleUpload, isUploading };
};
