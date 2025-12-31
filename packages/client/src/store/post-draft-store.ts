import type { PostCategory, Media } from 'shared';
import { create } from 'zustand';

type PostDraftState = {
  locationUrl: string;
  media: Media[];
  createdBy?: string;
  category: PostCategory;
  setCreatedBy?: (val: string) => void;
  setLocationUrl: (val: string) => void;
  addMedia: (m: Media[]) => void;
  updateMedia: (key: string, update: Partial<Media>) => void;
  removeMedia: (key: string) => void;
};

export const usePostDraftStore = create<PostDraftState>((set) => ({
  locationUrl: '',
  media: [],
  createdBy: '',
  category: 'other',
  setCreatedBy: (val) => set({ createdBy: val }),
  setLocationUrl: (val) => set({ locationUrl: val }),
  addMedia: (m) => set((s) => ({ media: [...s.media, ...m] })),
  updateMedia: (key, update) =>
    set((s) => ({
      media: s.media.map((m) => (m.key === key ? { ...m, ...update } : m)),
    })),
  removeMedia: (key) =>
    set((s) => ({ media: s.media.filter((m) => m.key !== key) })),
}));
