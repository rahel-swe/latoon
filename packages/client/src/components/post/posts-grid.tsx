"use client";

import { useMediaQuery } from "@/src/hooks/use-media-query";
import { useInfinitePostsQuery } from "@/src/queries/post-query";
import type { Post } from "@contracts/shared/types/post-types";
import { cn } from "@latoon/ui/lib/utils";
import InfiniteScroll from "react-infinite-scroll-component";
import PostCardSkeleton from "../skeletons/post-card-skeleton";
import PostsGridSkeleton from "../skeletons/posts-grid-skeleton";
import PostCard from "./post-card";
import { useMemo } from "react";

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
  const isMobile = useMediaQuery("(max-width:40rem)");

  const posts = useMemo(() => data?.pages.flatMap((p) => p.data) ?? [], [data]);

  if (isPending) return <PostsGridSkeleton className="" />;

  if (isError)
    return (
      <p className="text-center text-red-400 py-4 text-lg">{error?.message}</p>
    );

  return (
    <div
      id="posts-scroll-container"
      className={cn(
        "sm:h-[calc(100vh-4.5rem)] sm:overflow-y-auto sm:col-span-3 app-scrollbar-style scrollbar-w-0 md:scrollbar-w-2 pt-18 sm:pt-2.5 md:pt-3",
      )}
    >
      <InfiniteScroll
        key={isMobile ? "mobile-scroll" : "desktop-scroll"}
        dataLength={posts.length}
        next={fetchNextPage}
        hasMore={hasNextPage}
        scrollableTarget={
          isMobile ? "app-scroll-container" : "posts-scroll-container"
        }
        loader={isFetchingNextPage ? <PostCardSkeleton /> : null}
        className="w-full sm:px-2 mb-10 sm:mb-0"
      >
        {posts.map((post: Post) => (
          <PostCard key={post._id} post={post} className="sm:mb-3" />
        ))}
      </InfiniteScroll>
    </div>
  );
};

export default PostsGrid;
