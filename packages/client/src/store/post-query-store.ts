import { create } from 'zustand';

type PostQuery = {
  searchText?: string;
  type?: number;
  author?: number;
  category?: string;
  status?: string;
};

type PostQueryState = {
  postQuery: PostQuery;
  setSearchText: (searchText: string) => void;
  setType?: (genreId: number) => void;
  setCategory: (category: string) => void;
  setStatus?: (sortOrder: string) => void;
  setAuthor?: (sortOrder: string) => void;
};

export const usePostQueryStore = create<PostQueryState>((set) => ({
  postQuery: {},
  setSearchText: (searchText) => set(() => ({ postQuery: { searchText } })),
  setCategory: (category) => set(() => ({ postQuery: { category } })),
}));
