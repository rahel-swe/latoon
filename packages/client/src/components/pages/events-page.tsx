import EventsMap, { Event } from "../events-map";
import { useInfiniteEventQuery } from "../../queries/events-query";
import { Button } from "@latoon/ui/components/button";

const EventsPage = () => {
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
      <EventsMap events={events as Event[]} className="md:border-e-4" />
      <Button
        variant={"outline"}
        className="absolute inset-s-6 top-6 bg-secondary/15 backdrop-blur-sm"
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage}
      >
        {isFetchingNextPage ? "Loading..." : "More"}
      </Button>
    </div>
  );
};

export default EventsPage;
