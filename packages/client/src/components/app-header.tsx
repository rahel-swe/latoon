"use client";

import { cn } from "@latoon/ui/lib/utils";
import { useActiveTab } from "../hooks/use-active-tab";
import { useMediaQuery } from "../hooks/use-media-query";
import AppHeaderRight from "./app-header-right";
import AppLogo from "./app-logo";
import SearchInput from "./form/search-input";
import FeedTabs from "./feed-tabs";
import { useScrollDirection } from "../hooks/use-scroll-direction";

export const AppHeader = () => {
  const { activeTab } = useActiveTab();
  const isMobile = useMediaQuery("(max-width:40rem)");
  const { scrollDirection } = useScrollDirection();

  if (isMobile && !activeTab) return null;

  return (
    <div
      className={cn(
        "fixed sm:sticky sm:top-0 z-40 transition-all duration-300 border-b bg-background/90 backdrop-blur-2xl",
        isMobile && scrollDirection === "down" && "-translate-y-32",
      )}
    >
      <header
        className={cn(
          "flex gap-3 h-18 px-3 sm:px-6 items-center justify-between w-full sm:gap-2",
        )}
      >
        <AppLogo />
        <SearchInput className="hidden sm:flex ms-10 md:ms-0 me-auto rtl:mr-2" />
        <AppHeaderRight />
      </header>
      <FeedTabs />
    </div>
  );
};
