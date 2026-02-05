import type { PostStatus, PostType } from '@contracts/shared/types/post-types';
import { create } from 'zustand';

type PostQuery = {
  searchText?: string;
  type?: PostType | '';
  author?: string;
  status?: string;
};

type PostQueryState = {
  postQuery: PostQuery;
  setSearchText: (searchText: string) => void;
  setType: (type: PostType | '') => void;
  setStatus?: (status: PostStatus) => void;
  setAuthor?: (authorId: string) => void;
};

export const usePostQueryStore = create<PostQueryState>((set) => ({
  postQuery: {},
  setSearchText: (searchText) =>
    set((store) => ({ postQuery: { ...store.postQuery, searchText } })),
  setType: (type) =>
    set((store) => ({ postQuery: { ...store.postQuery, type } })),
}));
