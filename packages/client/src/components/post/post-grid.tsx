'use client';

import { useInfinitePostsQuery } from '@/src/queries/posts-queries';
import Masonry from 'react-masonry-css';
import InfiniteScroll from 'react-infinite-scroll-component';
import type { Post } from '@contracts/shared/types/post-types';
import PostsCardsSkeleton from '../skeletons/posts-cards-sckeleton';
import { Spinner } from '@latoon/ui/components/spinner';
import PostCard from './post-card';

// responsive breakpoints for masonry
const breakpointColumnsObj = {
  default: 3, // large screens
  1300: 2, // medium screens
  840: 1, // small/mobile
};

const PostGrid = () => {
  const { data, isError, fetchNextPage, error, hasNextPage, isPending } =
    useInfinitePostsQuery();

  if (isPending) return <PostsCardsSkeleton />;

  if (isError)
    return (
      <p className="text-center text-red-400 py-4 text-lg">{error?.message}</p>
    );

  const posts = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <InfiniteScroll
      dataLength={posts.length}
      next={fetchNextPage}
      hasMore={!!hasNextPage}
      scrollableTarget="post-scroll-container" // parent container handles scroll
      loader={<Spinner className="size-14 place-self-center" strokeWidth={2} />}
      endMessage={<p className="font-normal my-5 text-center">End of posts!</p>}
      className="w-full"
      style={{ overflow: 'visible' }}
    >
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="my-masonry-grid sm:mx-2"
        columnClassName="my-masonry-grid_column sm:px-2"
      >
        {posts.map((post: Post) => (
          <div key={post._id} className="mb-4">
            <PostCard post={post} />
          </div>
        ))}
      </Masonry>
    </InfiniteScroll>
  );
};

export default PostGrid;
