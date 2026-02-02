import { previewFiles } from '@/lib/preview-file';
import { optimizeImage, type ImageRole } from '@/lib/optimize-image';
import type { AppFile, FileType } from '@contracts/shared/types/post-types';

export const optimizedAndPreview = async (
  filesInput: FileList | File[] | null,
  role: ImageRole,
  type: FileType,
): Promise<{ previews: AppFile[] }> => {
  const optimizedFiles = await optimizeImage(filesInput, role);
  return previewFiles(optimizedFiles, type);
};
