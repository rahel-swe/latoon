import type { AppFile } from '@contracts/shared/types/file-types';
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

type FileDraftState = {
  files: AppFile[];
  addFiles: (m: AppFile[]) => void;
  updateFile: (key: string, update: Partial<AppFile>) => void;
  removeFile: (key: string) => void;
  getFileByKey?: (key: string) => AppFile | undefined;
  clearDraft: () => void;
};

export const useFileDraftStore = create<FileDraftState>()(
  immer((set, get) => ({
    files: [],
    addFiles: (m) =>
      set((state) => {
        state.files.push(...m);
      }),
    updateFile: (key, update) =>
      set((state) => {
        const f = state.files.find((f: AppFile) => f.key === key);
        if (f) Object.assign(f, update);
      }),
    removeFile: (key) =>
      set((state) => {
        state.files = state.files.filter((f: AppFile) => f.key !== key);
      }),
    clearDraft: () =>
      set((state) => {
        state.files = [];
      }),
    getFileByKey: (key) => get().files.find((f) => f.key === key),
  })),
);
