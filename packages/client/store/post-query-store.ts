import type { PostStatus, PostType } from '@contracts/shared/types/post-types';
import { create } from 'zustand';

type PostQuery = {
  searchText?: string;
  type?: string;
  author?: string;
  category?: string;
  status?: string;
};

type PostQueryState = {
  postQuery: PostQuery;
  setSearchText: (searchText: string) => void;
  setType?: (type: PostType) => void;
  setCategory: (category: string) => void;
  setStatus?: (status: PostStatus) => void;
  setAuthor?: (authorId: string) => void;
};

export const usePostQueryStore = create<PostQueryState>((set) => ({
  postQuery: {},
  setSearchText: (searchText) =>
    set((store) => ({ postQuery: { ...store.postQuery, searchText } })),
  setCategory: (category) =>
    set((store) => ({ postQuery: { ...store.postQuery, category } })),
}));
