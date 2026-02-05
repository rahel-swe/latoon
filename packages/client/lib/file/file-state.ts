import { AppFile } from '@contracts/shared/types/post-types';

export const updateFileState = (
  files: AppFile[],
  key: string,
  update: Partial<AppFile>,
): AppFile[] => {
  return files.map((f) => (f.key === key ? { ...f, ...update } : f));
};
