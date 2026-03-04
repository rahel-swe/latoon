"use client";

import { useSearchParams } from "next/navigation";
import EventsMap from "./events-map";
import PostsGrid from "./post/posts-grid";
import { useMediaQuery } from "../hooks/use-media-query";

const FeedViewOverlay = () => {
  const searchParams = useSearchParams();
  const isMobile = useMediaQuery("(max-width:640px)");

  if (!isMobile)
    return (
      <div className="w-full grid md:grid-cols-5 gap-1">
        <EventsMap />
        <PostsGrid />
      </div>
    );

  const view = searchParams.get("view");

  return (
    <>
      {view === "map" ? (
        <EventsMap filters={{ dateRange: "today" }} />
      ) : (
        <PostsGrid />
      )}
    </>
  );
};

export default FeedViewOverlay;
