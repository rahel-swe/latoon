import { AppFile, FileType } from '@contracts/shared/types/entities-type';
import { ImageRole, optimizeImages } from './optimize-image';
import { validateFileSize } from './validate-file-size';
import { createPreviews } from './create-preview';

export type ProcessMediaResult = {
   previews: AppFile[];
   rejected: File[];
};

export const processMedia = async (
   filesInput: FileList | File[] | null,
   role: ImageRole,
   maxFileSizeBytes?: number
): Promise<ProcessMediaResult> => {
   if (!filesInput?.length) return { previews: [], rejected: [] };

   const files = Array.from(filesInput);

   const type: FileType = files[0].type.startsWith('video') ? 'video' : 'image';

   const { valid, rejected } = validateFileSize(files, maxFileSizeBytes);

   const optimized =
      type === 'image' ? await optimizeImages(valid, role) : valid;

   const previews = createPreviews(optimized, type);

   return { previews, rejected };
};
