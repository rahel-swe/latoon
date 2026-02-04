'use client';

import {
  InfinitePostsQueryResponse,
  useInfinitePostsQuery,
} from '@/queries/posts-queries';
import InfiniteScroll from 'react-infinite-scroll-component';
import type { Post } from '@contracts/shared/types/post-types';
import PostsCardsSkeleton from '../skeletons/posts-cards-sckeleton';
import { Spinner } from '@latoon/ui/components/spinner';
import PostCard from './post-card';

const PostGrid = ({
  initialData,
}: {
  initialData: InfinitePostsQueryResponse;
}) => {
  const { data, isError, fetchNextPage, error, hasNextPage, isPending } =
    useInfinitePostsQuery(initialData);

  if (isPending) return <PostsCardsSkeleton />;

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
      className="w-full overflow-x-hidden columns-sm gap-4 sm:px-3"
      endMessage={<p className="font-normal my-5 text-center">End of posts!</p>}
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
