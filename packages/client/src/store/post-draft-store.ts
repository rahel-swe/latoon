import type { AppFile } from 'shared';
import { create } from 'zustand';

type PostDraftState = {
  locationUrl: string;
  media: AppFile[];
  author: string;
  isPostCreating: boolean;
  setLocationUrl: (val: string) => void;
  addMedia: (m: AppFile[]) => void;
  updateMedia: (key: string, update: Partial<AppFile>) => void;
  removeMedia: (key: string) => void;
  resetDraft: () => void;
  setIsPostCreating: (val: boolean) => void;
  setAuthor: (id: string) => void;
};

export const usePostDraftStore = create<PostDraftState>((set) => ({
  locationUrl: '',
  isPostCreating: false,
  media: [],
  author: '',
  setAuthor: (id) => set({ author: id }),
  setLocationUrl: (val) => set({ locationUrl: val }),
  setIsPostCreating: (val) => set({ isPostCreating: val }),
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
      locationUrl: '',
      author: '',
    })),
}));
