import FeedHeader from '@/src/components/feed-header';
import PostGrid from '@/src/components/post/post-grid';

const FeedPage = () => {
  return (
    <div className="mb-16 sm:mb-2">
      <header className="ml-4 mt-4">
        <h1 className="text-2xl font-semibold">Public Noticeboard</h1>
      </header>
      <FeedHeader />
      <PostGrid />
    </div>
  );
};

export default FeedPage;
