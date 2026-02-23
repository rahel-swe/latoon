import { uploadFile } from '@/src/services/file/upload-file-service';
import { authClient } from '@/src/lib/auth-client';
import { optimizedAndPreview } from '@/src/lib/file/optimized-and-preview';
import { useCallback, useState } from 'react';
import { overwriteFile } from '@/src/services/file/overwrite-file-service';
import { APP_BUCKET, AVATAR_BUCKET } from '@/src/lib/file/file-utils';
import { removeFilesFromSupabase } from '@/src/services/file/remove-file-service';

export type TargetImage = 'avatar' | 'cover';

export const useUploadProfileImage = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const uploadImage = useCallback(
    async (files: FileList | null, target: TargetImage) => {
      if (!files || files.length === 0) return;

      setIsUploading(true);
      setHasError(false);

      try {
        const { previews } = await optimizedAndPreview(
          files,
          'avatar',
          'image',
        );
        const file = previews[0];

        const { data, error } = await authClient.getSession();

        if (error || !data?.user) {
          setHasError(true);
          console.error('No user session for upload', error);
          return;
        }

        const currentKey =
          target === 'avatar' ? data.user.imageKey : data.user.coverIamgeKey;

        const result = currentKey
          ? await overwriteFile(
              currentKey,
              file,
              'image',
              APP_BUCKET + '/avatars',
            )
          : await uploadFile(file, APP_BUCKET + '/avatars');

        if (!result.success) {
          setHasError(true);
          console.log(result);
          return;
        }

        if (target === 'avatar')
          await authClient.updateUser({
            image: result.file.url,
            imageKey: result.file.key,
          });
        else
          await authClient.updateUser({
            coverIamge: result.file.url,
            coverIamgeKey: result.file.key,
          });
      } finally {
        setIsUploading(false);
      }
    },
    [],
  );

  const removeImage = useCallback(async (target: 'avatar' | 'cover') => {
    const { data } = await authClient.getSession();
    const user = data?.user;

    if (!user) return;

    const isAvatar = target === 'avatar';

    await authClient.updateUser(
      isAvatar
        ? { image: '', imageKey: '' }
        : { coverIamge: '', coverIamgeKey: '' },
    );

    const Key = isAvatar ? data?.user.imageKey : data?.user.coverIamgeKey;

    if (Key) await removeFilesFromSupabase(AVATAR_BUCKET, [Key]);
  }, []);

  return {
    handleUpload: uploadImage,
    handleRemove: removeImage,
    isUploading,
    isError: hasError,
  };
};
