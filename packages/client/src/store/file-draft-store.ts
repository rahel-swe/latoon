import type { AppFile } from '@contracts/shared/types/file-types';
import { create } from 'zustand';

type FileDraftState = {
  files: AppFile[];
  addFiles: (m: AppFile[]) => void;
  updateFile: (key: string, update: Partial<AppFile>) => void;
  removeFile: (key: string) => void;
  getFileByKey?: (key: string) => AppFile | undefined;
  resetFilesDraft: () => void;
};

export const useFileDraftStore = create<FileDraftState>((set) => ({
  files: [],
  addFiles: (m) => set((s) => ({ files: [...s.files, ...m] })),
  updateFile: (key, update) =>
    set((s) => ({
      files: s.files.map((m) => (m.key === key ? { ...m, ...update } : m)),
    })),
  removeFile: (key) =>
    set((s) => ({ files: s.files.filter((m) => m.key !== key) })),

  resetFilesDraft: () =>
    set(() => ({
      files: [],
    })),
}));
