import type { AppFile } from 'shared';
import { create } from 'zustand';

type PostDraftState = {
  media: AppFile[];
  isPostSubmiting: boolean;
  editPostId: string;
  setEditPostId: (id: string) => void;
  addMedia: (m: AppFile[]) => void;
  updateMedia: (key: string, update: Partial<AppFile>) => void;
  removeMedia: (key: string) => void;
  resetDraft: () => void;
  setIsPostSubmiting: (val: boolean) => void;
};

export const usePostDraftStore = create<PostDraftState>((set) => ({
  isPostSubmiting: false,
  media: [],
  author: '',
  editPostId: '',
  setEditPostId: (id) => set({ editPostId: id }),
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
      locationUrl: '',
      author: '',
      editPostId: '',
      isPostSubmiting: false,
    })),
}));
