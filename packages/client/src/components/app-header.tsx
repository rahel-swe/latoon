"use client";

import { Button } from "@latoon/ui/components/button";
import { cn } from "@latoon/ui/lib/utils";
import { ChartNoAxesGantt } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useActiveTab } from "../hooks/use-active-tab";
import { useMediaQuery } from "../hooks/use-media-query";
import { useScrollDirection } from "../hooks/use-scroll-direction";
import { authClient } from "../lib/auth-client";
import AppHeaderRight from "./app-header-right";
import AppLogo from "./app-logo";
import AuthButtons from "./auth-buttons";
import SearchInput from "./form/search-input";
import AppHeaderSkeleton from "./skeletons/app-header-skeleton";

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
        "h-18 ps-3 pe-6 sm:px-5  w-full transition-all duration-300 bg-background/0 rounded-b-4xl overflow-hidden",
        "fixed sm:sticky sm:top-0 z-40",
        // isMobile && scrollDirection === "down" && "-translate-y-32",
      )}
    >
      {isMobile ? (
        <div className="">
          <Button
            variant={"outline"}
            size={"icon-lg"}
            className="cursor-pointer backdrop-blur-3xl border bg-secondary/20 border-border/50 hover:bg-secondary/30 size-11.5 ms-2"
          >
            <ChartNoAxesGantt strokeWidth={3} className="size-5" />
          </Button>
        </div>
      ) : (
        <AppLogo className="hidden sm:flex sm:ms-1.5" />
      )}

      <SearchInput className="hidden md:flex md:ms-10 lg:ms-4 me-auto rtl:mr-2" />
      {data?.user ? <AppHeaderRight /> : <AuthButtons />}
    </header>
  );
};
