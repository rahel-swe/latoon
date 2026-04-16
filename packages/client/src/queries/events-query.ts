import { useInfiniteQuery } from '@tanstack/react-query';
import { InfinitePostsQueryResponse } from '../types/post-entities';
import { getEvents } from '../services/posts-service';
import { useEventQueryStore } from '../store/event-query-store';
import { feedKeys } from './query-keys/feed-key';

export const useInfiniteEventQuery = () => {
   const eventQuery = useEventQueryStore((s) => s.postQuery);

   return useInfiniteQuery<InfinitePostsQueryResponse>({
      queryKey: feedKeys.list({ ...eventQuery, type: 'event' }),
      queryFn: async ({ pageParam = null }) => {
         const { data } = await getEvents({
            cursor: pageParam,
            search: eventQuery?.search,
            dateRange: eventQuery?.dateRange,
         });
         return data;
      },
      initialPageParam: null,
      getNextPageParam: (lastPage) =>
         lastPage.pagination?.nextCursor ?? undefined,
   });
};
