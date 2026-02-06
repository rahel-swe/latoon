import { uploadFile } from '@/services/file/upload-file-service';
import { authClient } from '@/lib/auth-client';
import { optimizedAndPreview } from '@/lib/file/optimized-and-preview';
import { useState } from 'react';
import { overwriteFile } from '@/services/file/overwrite-file-service';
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

      const result = isImageExist
        ? await overwriteFile(
            data!.user.imageKey!,
            avatarFile,
            'image',
            AVATAR_BUCKET,
          )
        : await uploadFile(avatarFile);

      if (result.success)
        await authClient.updateUser({
          image: result.file.url,
          imageKey: result.file.key,
        });
    } catch (err) {
      console.error('Avatar upload failed', err);
    } finally {
      setIsUploading(false);
    }
  };

  return { handleUpload, isUploading };
};
