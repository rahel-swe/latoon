import { create } from 'zustand';

export type ServiceQueryType = {
   search?: string;
   author?: string;
};

type ServiceQueryState = {
   serviceQuery: ServiceQueryType;
   setSearchText: (searchText: string) => void;
   setAuthor?: (authorId: string) => void;
};

export const useServiceQueryStore = create<ServiceQueryState>((set) => ({
   serviceQuery: {},
   setSearchText: (searchText) =>
      set((store) => ({
         serviceQuery: { ...store.serviceQuery, search: searchText },
      })),
}));
