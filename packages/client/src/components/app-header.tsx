"use client";

import { cn } from "@latoon/ui/lib/utils";
import { useSearchParams } from "next/navigation";
import { useActiveTab } from "../hooks/use-active-tab";
import { useMediaQuery } from "../hooks/use-media-query";
import SearchInput from "./form/search-input";
import AppHeaderSkeleton from "./skeletons/app-header-skeleton";
import AppDropdownMenu from "./app-dropdown-menu";
import AppLogo from "./app-logo";
import { useAuthRequiredAction } from "../hooks/use-auth-required-action";
import AppHeaderEnd from "./app-header-end";
import AppHeaderAuthButtons from "./app-header-auth-buttons";

export const AppHeader = () => {
  const { activeTab, currentRoute } = useActiveTab();
  const isMobile = useMediaQuery("(max-width:40rem)");
  const { isAuthenticated, isPending } = useAuthRequiredAction();
  const searchParams = useSearchParams();
  const view = searchParams.get("view");

  const isDetailsPage = isMobile && !activeTab && currentRoute !== "feed";
  const isMapViewOnMobile = isMobile && view === "map";

  if (isMapViewOnMobile || isDetailsPage) return null;

  if (isPending) return <AppHeaderSkeleton />;

  return (
    <header
      className={cn(
        "flex gap-3 items-center justify-between sm:gap-2",
        "h-18 sm:h-16 ps-3.5 pe-2.5 sm:px-5 w-full transition-all ",
        "fixed sm:sticky sm:top-0 z-40",
        isDetailsPage && "sticky",
      )}
    >
      {(!isMobile || !isAuthenticated) && (
        <AppLogo className="mt-1" titleClassnName="" />
      )}

      {isMobile && isAuthenticated && <AppDropdownMenu />}
      <SearchInput className="hidden lg:flex me-auto rtl:mr-2 md:max-w-90" />
      {isAuthenticated ? <AppHeaderEnd /> : <AppHeaderAuthButtons />}
    </header>
  );
};
