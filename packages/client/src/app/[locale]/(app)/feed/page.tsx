'use client';

import { useMediaQuery } from '@/src/hooks/use-media-query';
import { useInfinitePostsQuery } from '@/src/queries/posts-query';
import type { Post } from '@contracts/shared/types/post-type';
import { cn } from '@latoon/ui/lib/utils';
import InfiniteScroll from 'react-infinite-scroll-component';
import PostCardSkeleton from '@/src/components/skeletons/post-card-skeleton';
import PostCard from '@/src/components/post/post-card';
import { useMemo } from 'react';

const PostsGrid = () => {
   const {
      data,
      isError,
      fetchNextPage,
      error,
      hasNextPage,
      isPending,
      isFetchingNextPage,
   } = useInfinitePostsQuery();
   const isMobile = useMediaQuery('(max-width:40rem)');

   const posts = useMemo(
      () => data?.pages.flatMap((p) => p.data) ?? [],
      [data]
   );

   if (isPending)
      return <PostCardSkeleton className="mt-16 sm:mt-0 sm:pt-18  sm:pb-2" />;

   if (isError)
      return (
         <p className="text-center text-red-400 py-4 text-lg">
            {error?.message}
         </p>
      );

   return (
      <div
         id="posts-scroll-container"
         className={cn(
            'sm:h-full sm:min-h-0 sm:overflow-y-auto sm:col-span-3 app-scrollbar-style sm:scrollbar-w-2 pt-page sm:pb-2 mb-10 sm:mb-0'
         )}
      >
         <InfiniteScroll
            key={isMobile ? 'mobile-scroll' : 'desktop-scroll'}
            dataLength={posts.length}
            next={fetchNextPage}
            hasMore={hasNextPage}
            scrollableTarget={
               isMobile ? 'app-scroll-container' : 'posts-scroll-container'
            }
            loader={isFetchingNextPage ? <PostCardSkeleton /> : null}
         >
            {posts.map((post: Post) => (
               <PostCard key={post._id} post={post} />
            ))}
         </InfiniteScroll>
      </div>
   );
};

export default PostsGrid;
