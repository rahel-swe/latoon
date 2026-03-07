"use client";

import { useInfinitePostsQuery } from "@/src/queries/post-query";
import type { Post } from "@contracts/shared/types/post-types";
import InfiniteScroll from "react-infinite-scroll-component";
import PostCardSkeleton from "../skeletons/post-card-skeleton";
import PostsGridSkeleton from "../skeletons/posts-grid-skeleton";
import PostCard from "./post-card";
import { useRef } from "react";
import { useScrollDirection } from "@/src/hooks/use-scroll-direction";
import { cn } from "@latoon/ui/lib/utils";
import { useMediaQuery } from "@/src/hooks/use-media-query";
import { useScrollStore } from "@/src/store/scroll-store";

const PostsGrid = () => {
  const { data, isError, fetchNextPage, error, hasNextPage, isPending } =
    useInfinitePostsQuery();
  const postsContainerRef = useRef(null);
  useScrollDirection(postsContainerRef, 100);
  const isMobile = useMediaQuery("(max-width:40rem)");
  const direction = useScrollStore((s) => s.direction);

  if (isPending) return <PostsGridSkeleton />;

  if (isError)
    return (
      <p className="text-center text-red-400 py-4 text-lg">{error?.message}</p>
    );

  const posts = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div
      ref={postsContainerRef}
      id="post-scroll-container"
      className={cn(
        "h-dvh sm:h-[calc(100vh-4.55rem)] overflow-y-auto sm:col-span-3 app-scrollbar-style scrollbar-w-0 md:scrollbar-w-2 pt-27 sm:pt-11.5 md:pt-3",
        isMobile && direction === "down" && "h-screen",
      )}
    >
      <InfiniteScroll
        dataLength={posts.length}
        next={fetchNextPage}
        hasMore={!!hasNextPage}
        scrollableTarget="post-scroll-container"
        loader={<PostCardSkeleton />}
        className="w-full sm:px-2 mb-10 sm:mb-0"
        style={{ overflow: "visible" }}
      >
        {posts.map((post: Post) => (
          <div key={post._id} className="sm:mb-3">
            <PostCard post={post} />
          </div>
        ))}
      </InfiniteScroll>
    </div>
  );
};

export default PostsGrid;
