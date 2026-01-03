import type { AppFile, FileType } from 'shared';

export const previewFiles = (
  filesList: FileList | null,
  type: FileType
): { previews: AppFile[] } => {
  if (!filesList || filesList.length === 0) return { previews: [] };

  const files = Array.from(filesList);
  const previews: AppFile[] = files.map((file) => ({
    key: crypto.randomUUID(),
    type,
    url: URL.createObjectURL(file),
    file,
    status: 'preview',
  }));

  return { previews };
};
