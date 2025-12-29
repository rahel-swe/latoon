import type { PostCategory, PostMedia } from 'shared';
import { create } from 'zustand';

type PostDraftState = {
  content: string;
  locationUrl: string;
  media: PostMedia[];
  category: PostCategory;
  setContent: (val: string) => void;
  setLocationUrl: (val: string) => void;
  addMedia: (m: PostMedia[]) => void;
  updateMedia: (key: string, update: Partial<PostMedia>) => void;
  removeMedia: (key: string) => void;
};

export const usePostDraftStore = create<PostDraftState>((set) => ({
  content: '',
  locationUrl: '',
  compensation: undefined,
  media: [],
  category: 'other',
  setContent: (val) => set({ content: val }),
  setLocationUrl: (val) => set({ locationUrl: val }),
  addMedia: (m) => set((s) => ({ media: [...s.media, ...m] })),
  updateMedia: (key, update) =>
    set((s) => ({
      media: s.media.map((m) => (m.key === key ? { ...m, ...update } : m)),
    })),
  removeMedia: (key) =>
    set((s) => ({ media: s.media.filter((m) => m.key !== key) })),
}));
