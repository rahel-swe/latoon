import type { PostStatus, EventType } from "@contracts/shared/types/post-types";
import { create } from "zustand";

type PostQuery = {
  searchText?: string;
  type?: EventType | "";
  author?: string;
  status?: string;
};

type PostQueryState = {
  postQuery: PostQuery;
  setSearchText: (searchText: string) => void;
  setType: (type: EventType | "") => void;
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
