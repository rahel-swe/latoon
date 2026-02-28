import PostGrid from '@/src/components/post/post-grid';
import EventsMap from '@/src/components/events-map';

const FeedPage = () => {
  return (
    <div className="w-full grid md:grid-cols-5 gap-2">
      <div className="hidden md:block border rounded-lg p-2 max-h-7rem col-span-2 m-2">
        <h2>All events on one place</h2>{' '}
        <EventsMap
          filters={{
            dateRange: 'today',
          }}
        />
      </div>

      <PostGrid />
    </div>
  );
};

export default FeedPage;
