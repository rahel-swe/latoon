"use client";

import { cn } from "@latoon/ui/lib/utils";
import { useActiveTab } from "../hooks/use-active-tab";
import { useMediaQuery } from "../hooks/use-media-query";
import AppHeaderRight from "./app-header-right";
import AppLogo from "./app-logo";
import SearchInput from "./form/search-input";
import { useScrollStore } from "../store/scroll-store";
import FeedTabs from "./feed-tabs";

export const AppHeader = () => {
  const { activeTab } = useActiveTab();
  const isMobile = useMediaQuery("(max-width:40rem)");
  const direction = useScrollStore((s) => s.direction);

  if (isMobile && !activeTab) return null;

  return (
    <div
      className={cn(
        "transition-transform duration-300 border-b",
        isMobile && direction === "down" && "-translate-y-32 absolute",
      )}
    >
      <header
        className={cn(
          "sm:sticky sm:top-0 z-40 flex flex-col gap-3 backdrop-blur-2xl h-18 px-3 sm:px-6 bg-background/20 items-center justify-center w-full ",
        )}
      >
        <div className="flex items-center justify-between w-full sm:gap-2">
          <AppLogo />
          <SearchInput className="hidden sm:flex ms-10 md:ms-0 me-auto rtl:mr-2" />
          <AppHeaderRight />
        </div>
      </header>
      <FeedTabs />
    </div>
  );
};
