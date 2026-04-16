import imageCompression, { type Options } from 'browser-image-compression';
import { getFileExtension } from '@/src/lib/file/file-utils';

export type ImageRole = 'low' | 'medium';

const roleOptions: Record<ImageRole, Options> = {
   low: {
      maxSizeMB: 1,
      maxWidthOrHeight: 512,
      useWebWorker: true,
      fileType: 'image/webp',
   },
   medium: {
      maxSizeMB: 2,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      fileType: 'image/jpeg',
   },
};

export const optimizeImages = async (
   files: File[],
   role: ImageRole
): Promise<File[]> => {
   const options = roleOptions[role];

   return Promise.all(
      files.map(async (file) => {
         try {
            const compressed = await imageCompression(file, options);

            const ext = getFileExtension(file.name);
            const name = file.name.replace(/\.\w+$/, `.${ext}`);

            return new File([compressed], name, {
               type: options.fileType,
               lastModified: Date.now(),
            });
         } catch {
            return file;
         }
      })
   );
};
