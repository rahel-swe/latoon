import { previewFiles } from '@/src/lib/file/preview-file';
import { optimizeImage, type ImageRole } from '@/src/lib/file/optimize-image';
import type { AppFile, FileType } from '@contracts/shared/types/post-types';

export const optimizedAndPreview = async (
  files: FileList | File[] | null,
  role: ImageRole,
  type: FileType,
): Promise<{ previews: AppFile[] }> => {
  const optimizedFiles = await optimizeImage(files, role);
  const previewAndOptimized = previewFiles(optimizedFiles, type);

  return previewAndOptimized;
};
