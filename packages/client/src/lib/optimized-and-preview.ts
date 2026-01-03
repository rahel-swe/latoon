import { previewFiles } from '@/helpers/file-preview';
import { optimizeImage, type ImageRole } from '@/helpers/optimize-image';
import type { AppFile, FileType } from 'shared';

export const optimizedAndPreview = async (
  filesInput: FileList | File[] | null,
  role: ImageRole,
  type: FileType
): Promise<{ previews: AppFile[] }> => {
  const optimizedFiles = await optimizeImage(filesInput, role);
  return previewFiles(optimizedFiles, type);
};
