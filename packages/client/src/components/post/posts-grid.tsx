"use client";

import { useInfinitePostsQuery } from "@/src/queries/post-query";
import type { Post } from "@contracts/shared/types/post-types";
import InfiniteScroll from "react-infinite-scroll-component";
import PostCardSkeleton from "../skeletons/post-card-skeleton";
import PostsGridSkeleton from "../skeletons/posts-grid-skeleton";
import PostCard from "./post-card";

const PostsGrid = () => {
  const { data, isError, fetchNextPage, error, hasNextPage, isPending } =
    useInfinitePostsQuery();

  if (isPending) return <PostsGridSkeleton />;

  if (isError)
    return (
      <p className="text-center text-red-400 py-4 text-lg">{error?.message}</p>
    );

  const posts = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div
      id="post-scroll-container"
      className="h-[calc(100vh-7.3rem)] sm:h-[calc(100vh-4.5rem)] overflow-y-auto col-span-3 app-scrollbar-style scrollbar-w-0 md:scrollbar-w-2 sm:pt-3"
    >
      <InfiniteScroll
        dataLength={posts.length}
        next={fetchNextPage}
        hasMore={!!hasNextPage}
        scrollableTarget="post-scroll-container"
        loader={<PostCardSkeleton />}
        className="w-full sm:px-2 mb-20 sm:mb-0"
        style={{ overflow: "visible" }}
      >
        {posts.map((post: Post) => (
          <div key={post._id} className="sm:mb-4">
            <PostCard post={post} />
          </div>
        ))}
      </InfiniteScroll>
    </div>
  );
};

export default PostsGrid;
