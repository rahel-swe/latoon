import EventsMap, { Event } from "./events-map";
import { useInfiniteEventQuery } from "../queries/event-query";
import { Button } from "@latoon/ui/components/button";
import { useRouter as useNextIntlRouter } from "@/src/i18n/navigation";
import { useRouter } from "@bprogress/next/app";

const EventsContainer = () => {
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });

  const {
    data,
    isPending,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteEventQuery();

  if (isPending) return <p>Loading events...</p>;

  if (error) return <p>{error.message}</p>;

  const events = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div className="sm:mt-0 h-screen sm:sm:mt-0 sm:h-[calc(100vh-4.5rem)] md:col-span-2 relative">
      <Button
        onClick={() => router.push("/feed?view=posts")}
        className="fixed inset-s-2 top-2 z-50"
      >
        Posts
      </Button>
      <EventsMap events={events as Event[]} routerPush={router.push} />
      <Button
        className="absolute inset-s-2 bottom-2"
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage}
      >
        {isFetchingNextPage ? "Loading..." : "More"}
      </Button>
    </div>
  );
};

export default EventsContainer;
