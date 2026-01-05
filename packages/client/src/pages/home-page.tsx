import { PostCard } from '@/components/post/post-card';
import PostCardSkeleton from '@/components/skeletons/post-card-sckeleton';
import { Spinner } from '@/components/ui/spinner';
import { useInfinitePostsQuery } from '@/queries/posts';
import { Smile } from 'lucide-react';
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

  if (isLoading) return <PostCardSkeleton />;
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
      <div
        ref={loadMoreRef}
        className="py-4 text-center flex items-cetner justify-center text-secondary-foreground/80"
      >
        {isFetchingNextPage && <Spinner className="size-14" strokeWidth={2} />}
        {!hasNextPage && (
          <div className="grid place-items-center gap-2">
            <Smile size={60} className="text-secondary-foreground/80" />
            <p className="font-medium">End of posts!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
