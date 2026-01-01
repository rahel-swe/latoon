import type { AppFile, FileType } from 'shared';

export const previewFiles = (
  filesList: FileList | null,
  mediaType: FileType,
  onAdd: (files: AppFile[]) => void
) => {
  if (!filesList || filesList.length === 0) return;

  const files = Array.from(filesList);
  const previews: AppFile[] = files.map((file) => ({
    key: crypto.randomUUID(),
    type: mediaType,
    url: URL.createObjectURL(file),
    file,
    status: 'preview',
  }));

  onAdd(previews);
};
