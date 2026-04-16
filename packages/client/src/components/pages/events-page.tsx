import EventsMap, { Event } from '../events-map';
import { useInfiniteEventQuery } from '../../queries/events-query';
import { Button } from '@latoon/ui/components/button';

const EventsPage = () => {
   const {
      data,
      isPending,
      error,
      hasNextPage,
      fetchNextPage,
      isFetchingNextPage,
   } = useInfiniteEventQuery();

   if (isPending) return <p className="col-span-2">Loading events...</p>;
   if (error) return <p>{error.message}</p>;

   const events = data?.pages.flatMap((page) => page.data) ?? [];

   return (
      <div className="h-full min-h-0 md:col-span-2 relative sm:pt-19 sm:ps-2.5">
         <div className="sm:rounded-t-lg sm:border-s sm:border-t sm:border-e h-full overflow-hidden">
            <EventsMap events={events as Event[]} className="" />
         </div>

         <Button
            variant={'outline'}
            className="absolute inset-s-6 top-6 bg-secondary/15 backdrop-blur-sm"
            onClick={() => fetchNextPage()}
            disabled={!hasNextPage || isFetchingNextPage}
         >
            {isFetchingNextPage ? 'Loading...' : 'More'}
         </Button>
      </div>
   );
};

export default EventsPage;
