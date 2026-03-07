"use client";

import { useMediaQuery } from "@/src/hooks/use-media-query";
import { Tabs, TabsList, TabsTrigger } from "@latoon/ui/components/tabs";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActiveTab } from "@/src/hooks/use-active-tab";

const FeedTabs = () => {
  const isMobile = useMediaQuery("(max-width:48rem)");
  const { activeTab } = useActiveTab();
  const searchParams = useSearchParams();

  const view = searchParams.get("view");

  if (!isMobile || !activeTab || activeTab.value !== "feed") return null;

  return (
    <Tabs
      orientation="horizontal"
      value={view ?? "posts"}
      className="sm:fixed top-17.5 sm:border-t sm:border-b sm:inset-e-0 sm:w-[calc(100vw-5.55rem)] sm:backdrop-blur-2xl sm:bg-background sm:overflow-hidden"
    >
      <TabsList
        variant={"line"}
        className="flex items-center justify-evenly w-screen bg-transparent"
      >
        <Link href="/feed/?view=posts">
          <TabsTrigger value={"posts"} className="">
            All Posts
          </TabsTrigger>
        </Link>
        <Link href="/feed/?view=map">
          <TabsTrigger value={"map"} className="">
            Events Map
          </TabsTrigger>
        </Link>
      </TabsList>
    </Tabs>
  );
};

export default FeedTabs;
