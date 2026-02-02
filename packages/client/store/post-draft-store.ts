import type { AppFile } from '@contracts/shared/types/post-types';
import { create } from 'zustand';

type PostDraftState = {
  media: AppFile[];
  isPostSubmiting: boolean;
  addMedia: (m: AppFile[]) => void;
  updateMedia: (key: string, update: Partial<AppFile>) => void;
  removeMedia: (key: string) => void;
  resetDraft: () => void;
  setIsPostSubmiting: (val: boolean) => void;
};

export const usePostDraftStore = create<PostDraftState>((set) => ({
  isPostSubmiting: false,
  media: [],
  setIsPostSubmiting: (val) => set({ isPostSubmiting: val }),
  addMedia: (m) => set((s) => ({ media: [...s.media, ...m] })),
  updateMedia: (key, update) =>
    set((s) => ({
      media: s.media.map((m) => (m.key === key ? { ...m, ...update } : m)),
    })),
  removeMedia: (key) =>
    set((s) => ({ media: s.media.filter((m) => m.key !== key) })),
  resetDraft: () =>
    set(() => ({
      media: [],
      isPostSubmiting: false,
    })),
}));
