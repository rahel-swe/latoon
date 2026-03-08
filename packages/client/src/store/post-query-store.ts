import { create } from "zustand";

export type PostQuery = {
  search?: string;
  author?: string;
};

type PostQueryState = {
  postQuery: PostQuery;
  setSearchText: (searchText: string) => void;
  setAuthor?: (authorId: string) => void;
};

export const usePostQueryStore = create<PostQueryState>((set) => ({
  postQuery: {},
  setSearchText: (searchText) =>
    set((store) => ({ postQuery: { ...store.postQuery, search: searchText } })),
}));
