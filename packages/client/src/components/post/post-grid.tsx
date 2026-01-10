import { useInfinitePostsQuery } from '@/queries/posts-queries';
import { Smile } from 'lucide-react';
import InfiniteScroll from 'react-infinite-scroll-component';
import type { Post } from 'shared';
import { Spinner } from '../ui/spinner';
import { PostCard } from './post-card';
import PostCardSkeleton from '../skeletons/post-card-sckeleton';

const PostGrid = () => {
  const {
    data,
    isError,
    fetchNextPage,
    error,
    hasNextPage,
    isPending,
    isFetching,
  } = useInfinitePostsQuery();

  if (isFetching || isPending) return <PostCardSkeleton />;

  if (isError)
    return (
      <p className="text-center text-red-400 py-4 text-lg">{error?.message}</p>
    );

  const posts: Post[] = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <InfiniteScroll
      dataLength={posts.length}
      next={fetchNextPage}
      hasMore={!!hasNextPage}
      loader={<Spinner className="size-14 place-self-center" strokeWidth={2} />}
      className="w-full overflow-x-hidden columns-sm gap-4 sm:p-3 pt-2"
      endMessage={
        <>
          <Smile
            size={60}
            className="text-secondary-foreground/80 place-self-center"
          />
          <p className="font-medium place-self-center mb-5">End of posts!</p>
        </>
      }
    >
      {posts.map((post: Post) => (
        <div key={post._id} className="break-inside-avoid mb-4">
          <PostCard post={post} />
        </div>
      ))}
    </InfiniteScroll>
  );
};

export default PostGrid;
