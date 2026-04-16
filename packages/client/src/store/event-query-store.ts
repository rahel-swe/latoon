import { DateRange } from '@contracts/shared/types/entities-type';
import type { EventStatus, EventType } from '@contracts/shared/types/post-type';
import { create } from 'zustand';

export type EventQuery = {
   search?: string;
   type?: EventType | '';
   author?: string;
   status?: string;
   dateRange?: DateRange;
};

type EventQueryState = {
   postQuery: EventQuery;
   setSearchText: (searchText: string) => void;
   setType: (type: EventType | '') => void;
   setStatus?: (status: EventStatus) => void;
   setAuthor?: (authorId: string) => void;
   setDateRange?: (dateRange: DateRange) => void;
};

export const useEventQueryStore = create<EventQueryState>((set) => ({
   postQuery: {},
   setSearchText: (searchText) =>
      set((store) => ({
         postQuery: { ...store.postQuery, search: searchText },
      })),
   setType: (type) =>
      set((store) => ({ postQuery: { ...store.postQuery, type } })),
}));
