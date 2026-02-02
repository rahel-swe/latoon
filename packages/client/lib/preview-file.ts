import type { AppFile, FileType } from '@contracts/shared/types/post-types';

export const previewFiles = (
  filesInput: FileList | File[] | null,
  type: FileType,
): { previews: AppFile[] } => {
  if (!filesInput || filesInput.length === 0) {
    return { previews: [] };
  }

  const files = Array.from(filesInput as FileList | File[]);

  const previews: AppFile[] = files.map((file) => ({
    key: crypto.randomUUID(),
    type,
    url: URL.createObjectURL(file),
    file,
    status: 'preview',
  }));

  return { previews };
};
