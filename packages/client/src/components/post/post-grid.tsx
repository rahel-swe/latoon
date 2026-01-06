import { useInfinitePostsQuery } from '@/queries/posts';
import { Smile } from 'lucide-react';
import { useRef, useEffect } from 'react';
import type { Post } from 'shared';
import { Spinner } from '../ui/spinner';
import { PostCard } from './post-card';

const PostGrid = () => {
  const {
    data,
    isError,
    fetchNextPage,
    error,
    hasNextPage,
    isFetchingNextPage,
  } = useInfinitePostsQuery();

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!loadMoreRef.current || !hasNextPage) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) fetchNextPage();
    });

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  if (isError)
    return (
      <p className="text-center text-red-400 py-4 text-lg">{error?.message}</p>
    );

  const posts: Post[] = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <>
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
    </>
  );
};

export default PostGrid;
