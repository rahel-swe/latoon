import { useInfiniteQuery } from "@tanstack/react-query";
import { InfinitePostsQueryResponse } from "../types/post-entities";
import { getEvents } from "../services/post-service";
import { useEventQueryStore } from "../store/event-query-store";

export const useInfiniteEventQuery = () => {
  const eventQuery = useEventQueryStore((s) => s.postQuery);

  return useInfiniteQuery<InfinitePostsQueryResponse>({
    queryKey: ["events", eventQuery.search, eventQuery.dateRange],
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
