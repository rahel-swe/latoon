import { create } from 'zustand';

export type PostQueryType = {
   search?: string;
   author?: string;
};

type PostQueryState = {
   postQuery: PostQueryType;
   setSearchText: (searchText: string) => void;
   setAuthor?: (authorId: string) => void;
};

export const usePostQueryStore = create<PostQueryState>((set) => ({
   postQuery: {},
   setSearchText: (searchText) =>
      set((store) => ({
         postQuery: { ...store.postQuery, search: searchText },
      })),
}));
