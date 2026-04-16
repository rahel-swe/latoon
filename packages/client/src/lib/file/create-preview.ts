import { AppFile, FileType } from '@contracts/shared/types/entities-type';

export const createPreviews = (files: File[], type: FileType): AppFile[] => {
   return files.map((file) => ({
      key: crypto.randomUUID(),
      type,
      file,
      url: URL.createObjectURL(file),
      status: 'preview',
   }));
};
