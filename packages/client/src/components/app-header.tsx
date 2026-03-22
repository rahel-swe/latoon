"use client";

import { cn } from "@latoon/ui/lib/utils";
import { useSearchParams } from "next/navigation";
import { useActiveTab } from "../hooks/use-active-tab";
import { useMediaQuery } from "../hooks/use-media-query";
import { useScrollDirection } from "../hooks/use-scroll-direction";
import { authClient } from "../lib/auth-client";
import AppHeaderEnd from "./app-header-end";
import AppLogo from "./app-logo";
import AuthButtons from "./auth-buttons";
import SearchInput from "./form/search-input";
import AppHeaderSkeleton from "./skeletons/app-header-skeleton";
import AppDropdownMenu from "./app-dropdown-menu";

export const AppHeader = () => {
  const { activeTab, currentRoute } = useActiveTab();
  const isMobile = useMediaQuery("(max-width:40rem)");
  const { scrollDirection } = useScrollDirection();
  const { isPending, data } = authClient.useSession();

  const searchParams = useSearchParams();

  const view = searchParams.get("view");

  if (isPending) return <AppHeaderSkeleton />;

  if (isMobile && ((!activeTab && currentRoute !== "feed") || view === "map"))
    return null;

  return (
    <header
      className={cn(
        "flex gap-3 items-center justify-between sm:gap-2",
        "h-18 ps-5 pe-2.5 sm:px-5 w-full transition-all",
        "fixed sm:sticky sm:top-0 z-40",
        // isMobile && scrollDirection === "down" && "-translate-y-32",
      )}
    >
      {isMobile ? (
        <AppDropdownMenu />
      ) : (
        <AppLogo className="hidden sm:flex sm:ms-1.5" />
      )}

      <SearchInput className="hidden md:flex md:ms-10 lg:ms-4 me-auto rtl:mr-2" />
      {data?.user ? <AppHeaderEnd /> : <AuthButtons />}
    </header>
  );
};
