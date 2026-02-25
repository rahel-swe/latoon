import SingleSelectFilterSkeleton from './single-select-filter-skeleton';
import PostCardSkeleton from './post-card-skeleton';

const PostsGridSkeleton = () => {
  return (
    <main className="overflow-y-hidden sm:overflow-y-auto col-span-3 h-[calc(100dvh-4.5rem)] sm:px-3">
      <SingleSelectFilterSkeleton />
      <PostCardSkeleton />
    </main>
  );
};

export default PostsGridSkeleton;
