import { getFileExtension } from '@/src/lib/file/file-utils';
import imageCompression, { type Options } from 'browser-image-compression';

export type ImageRole = 'avatar' | 'post';

const roleOptions: Record<ImageRole, Options> = {
  avatar: {
    maxSizeMB: 1,
    maxWidthOrHeight: 512,
    useWebWorker: true,
    fileType: 'image/webp',
  },
  post: {
    maxSizeMB: 2,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    fileType: 'image/jpeg',
  },
};

export const optimizeImage = (
  incomingFiles: File[] | FileList | null,
  role: ImageRole,
): Promise<File[]> | [] => {
  if (!incomingFiles || incomingFiles.length === 0) return [];

  const options = roleOptions[role];
  const files = Array.from(incomingFiles);

  const compressedFiles = files.map(async (f) => {
    try {
      const compressedFile = await imageCompression(f, options);
      const ext = getFileExtension(f.name);
      const newName = f.name.replace(/\.\w+$/, `.${ext}`);

      return new File([compressedFile], newName, {
        type: options.fileType,
        lastModified: Date.now(),
      });
    } catch (err) {
      // If compression fails for one file, fallback to the original file (don't break whole batch)
      console.warn(
        'optimizeImage: compression failed, falling back to original file',
        err,
      );
      return f;
    }
  });

  return Promise.all(compressedFiles);
};
