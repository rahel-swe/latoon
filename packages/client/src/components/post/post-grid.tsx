'use client';

import { useInfinitePostsQuery } from '@/src/queries/posts-queries';
import type { Post } from '@contracts/shared/types/post-types';
import { Spinner } from '@latoon/ui/components/spinner';
import InfiniteScroll from 'react-infinite-scroll-component';
import PostsGridHeader from '../feed-header';
import PostsCardsSkeleton from '../skeletons/posts-cards-skeleton';
import PostCard from './post-card';

const PostGrid = () => {
  const { data, isError, fetchNextPage, error, hasNextPage, isPending } =
    useInfinitePostsQuery();

  const posts = data?.pages.flatMap((page) => page.data) ?? [];

  if (isPending) return <PostsCardsSkeleton />;

  if (isError)
    return (
      <p className="text-center text-red-400 py-4 text-lg">{error?.message}</p>
    );

  return (
    <div
      id="post-scroll-container"
      className="h-[calc(100vh-4.5rem)] overflow-y-auto overflow-x-hidden col-span-3"
    >
      <PostsGridHeader />
      <InfiniteScroll
        dataLength={posts.length}
        next={fetchNextPage}
        hasMore={!!hasNextPage}
        scrollableTarget="post-scroll-container"
        loader={
          <Spinner className="size-14 place-self-center" strokeWidth={2} />
        }
        endMessage={
          <p className="font-normal my-5 text-center sm:px-3">End of posts!</p>
        }
        className="w-full sm:px-2"
        style={{ overflow: 'visible' }}
      >
        {posts.map((post: Post) => (
          <div key={post._id} className="mb-4">
            <PostCard post={post} />
          </div>
        ))}
      </InfiniteScroll>
    </div>
  );
};

export default PostGrid;
