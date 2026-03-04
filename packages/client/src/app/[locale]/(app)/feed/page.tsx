import FeedTabs from "@/src/components/feed-tabs";
import FeedViewOverlay from "@/src/components/feed-view-overlay";

const FeedPage = () => {
  return (
    <div className="w-full grid">
      <FeedTabs />
      <FeedViewOverlay />
    </div>
  );
};

export default FeedPage;
