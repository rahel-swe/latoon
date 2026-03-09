"use client";

import { useSearchParams } from "next/navigation";
import PostsGrid from "../post/posts-grid";
import { useMediaQuery } from "../../hooks/use-media-query";
import EventsContainer from "../events-container";
import NavigateEventsMap from "../navigate-events-map";

const FeedViewLayout = () => {
  const searchParams = useSearchParams();
  const isMobile = useMediaQuery("(max-width:48rem)");

  if (!isMobile)
    return (
      <div className="w-full hidden md:grid md:grid-cols-5 gap-1">
        <EventsContainer />
        <PostsGrid />
      </div>
    );

  const view = searchParams.get("view");

  return (
    <>
      {view === "map" ? (
        <EventsContainer />
      ) : (
        <>
          <PostsGrid />
          <NavigateEventsMap />
        </>
      )}
    </>
  );
};

export default FeedViewLayout;
