import { PostCard } from '@/components/post/post-card';
import { useInfinitePostsQuery } from '@/queries/posts';
import { useEffect, useRef } from 'react';
import type { Post } from 'shared';

const HomePage = () => {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfinitePostsQuery();

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!loadMoreRef.current || !hasNextPage) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        fetchNextPage();
      }
    });

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  if (isLoading) return <p className="text-center py-4">Loading posts…</p>;
  if (isError)
    return (
      <p className="text-center text-red-500 py-4">Failed to fetch posts</p>
    );

  const posts: Post[] = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div className="w-full overflow-x-hidden sm:p-1 pt-2 mb-16">
      <div className="w-full overflow-x-hidden columns-sm gap-4">
        {posts.map((post: Post) => (
          <div key={post._id} className="break-inside-avoid mb-4">
            <PostCard post={post} />
          </div>
        ))}
      </div>
      {/* Loader trigger */}
      <div ref={loadMoreRef} className="py-4 text-center">
        {isFetchingNextPage && <p>Loading more…</p>}
        {!hasNextPage && <p className="text-gray-500">No more posts</p>}
      </div>
    </div>
  );
};

export default HomePage;
