"use client";

import { useMediaQuery } from "@/src/hooks/use-media-query";
import { useQuerySearch } from "@/src/hooks/use-query-search";
import { usePostQueryStore } from "@/src/store/post-query-store";
import { Tabs, TabsList, TabsTrigger } from "@latoon/ui/components/tabs";
import { cn } from "@latoon/ui/lib/utils";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

const FeedTabs = () => {
  const { postQuery, setSearchText, setType } = usePostQueryStore();
  const [search] = useQuerySearch();
  const isMobile = useMediaQuery("(max-width:640px)");
  const searchParams = useSearchParams();

  const view = searchParams.get("view");

  useEffect(() => {
    setSearchText(search);
  }, [search, setSearchText]);

  if (!isMobile) return null;

  return (
    <Tabs className={cn("mt-2")} orientation="horizontal" value={view ?? ""}>
      <TabsList
        variant={"line"}
        className="flex items-center justify-evenly border-b w-screen"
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
