import FeedHeader from '@/components/feed-header';
import PostGrid from '@/components/post/post-grid';
import { getPosts } from '@/services/posts-services';

const FeedPage = async () => {
  const { data } = await getPosts();
  return (
    <div className="mb-16 sm:mb-2">
      <header className="ml-4 mt-4">
        <h1 className="text-2xl font-semibold">Public Noticeboard</h1>
      </header>
      <FeedHeader />
      <PostGrid initialData={data} />
    </div>
  );
};

export default FeedPage;
