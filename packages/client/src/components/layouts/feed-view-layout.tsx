"use client";

import { useSearchParams } from "next/navigation";
import PostsGrid from "../post/posts-grid";
import { useMediaQuery } from "../../hooks/use-media-query";
import EventsPage from "../pages/events-page";

const FeedViewLayout = () => {
  const searchParams = useSearchParams();
  const isMobile = useMediaQuery("(max-width:48rem)");

  if (!isMobile)
    return (
      <div className="w-full hidden md:grid md:grid-cols-5 gap-1">
        <EventsPage />
        <PostsGrid />
      </div>
    );

  const view = searchParams.get("view");

  return <>{view === "map" ? <EventsPage /> : <PostsGrid />}</>;
};

export default FeedViewLayout;
