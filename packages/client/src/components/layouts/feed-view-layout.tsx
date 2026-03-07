"use client";

import { useSearchParams } from "next/navigation";
import EventsMap from "../events-map";
import PostsGrid from "../post/posts-grid";
import { useMediaQuery } from "../../hooks/use-media-query";

const FeedViewLayout = () => {
  const searchParams = useSearchParams();
  const isMobile = useMediaQuery("(max-width:48rem)");

  if (!isMobile)
    return (
      <div className="w-full hidden md:grid md:grid-cols-5 gap-1">
        <EventsMap />
        <PostsGrid />
      </div>
    );

  const view = searchParams.get("view");

  return (
    <>
      {view === "map" ? (
        <div className="mt-27 sm:mt-0 h-[calc(100vh-6.77rem)] sm:sm:mt-0 sm:h-[calc(100vh-4.55rem)]">
          <EventsMap filters={{ dateRange: "today" }} />
        </div>
      ) : (
        <PostsGrid />
      )}
    </>
  );
};

export default FeedViewLayout;
