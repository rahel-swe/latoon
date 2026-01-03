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

export const optimizeImage = async (
  file: File,
  role: ImageRole
): Promise<File> => {
  try {
    const options = roleOptions[role];
    const compressedFile = await imageCompression(file, options);

    const ext = options.fileType?.split('/')[1] ?? 'jpg';
    return new File([compressedFile], file.name.replace(/\.\w+$/, `.${ext}`), {
      type: options.fileType,
      lastModified: Date.now(),
    });
  } catch (err) {
    console.error(`Image optimization failed for role "${role}":`, err);
    return file;
  }
};
