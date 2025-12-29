import type { PostCategory, PostMedia } from 'shared';
import { create } from 'zustand';

type PostDraftState = {
  content: string;
  locationUrl: string;
  compensation?: number;
  media: PostMedia[];
  category: PostCategory;

  setContent: (val: string) => void;
  setLocationUrl: (val: string) => void;
  setCompensation: (val: number) => void; // later remove this line if not needed

  addMedia: (m: PostMedia[]) => void;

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
  setCompensation: (val) => set({ compensation: val }),
  addMedia: (m) => set((s) => ({ media: [...s.media, ...m] })),
  removeMedia: (key) =>
    set((s) => ({ media: s.media.filter((m) => m.key !== key) })),
}));
