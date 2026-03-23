"use client";

import { cn } from "@latoon/ui/lib/utils";
import { useSearchParams } from "next/navigation";
import { useActiveTab } from "../hooks/use-active-tab";
import { useMediaQuery } from "../hooks/use-media-query";
import { authClient } from "../lib/auth-client";
import AppHeaderEnd from "./app-header-end";
import AppLogo from "./app-logo";
import AppHeaderAuthButtons from "./app-header-auth-buttons";
import SearchInput from "./form/search-input";
import AppHeaderSkeleton from "./skeletons/app-header-skeleton";
import AppDropdownMenu from "./app-dropdown-menu";
import { useMemo } from "react";
import { Button } from "@latoon/ui/components/button";
import { ArrowLeft } from "lucide-react";
import { useBProgressRouter } from "../hooks/use-bprogress-router";
import { useTranslations } from "next-intl";

export const AppHeader = ({ title }: { title?: string }) => {
  const { activeTab, currentRoute } = useActiveTab();
  const isMobile = useMediaQuery("(max-width:40rem)");
  const { isPending, data } = authClient.useSession();
  const router = useBProgressRouter();
  const tCommon = useTranslations("Common");
  const searchParams = useSearchParams();
  const view = searchParams.get("view");

  const isDetials = useMemo(
    () => isMobile && !activeTab && currentRoute !== "feed",
    [activeTab, currentRoute, isMobile],
  );

  if (isMobile && view === "map") return null;

  if (isPending) return <AppHeaderSkeleton />;

  return (
    <header
      className={cn(
        "flex gap-3 items-center justify-between sm:gap-2",
        "h-18 ps-5 pe-2.5 sm:px-5 w-full transition-all",
        "fixed sm:sticky sm:top-0 z-40",
        isDetials && "sticky pt-2.5",
      )}
    >
      {isMobile ? (
        isDetials ? (
          <Button
            variant={"outline"}
            size={"lg"}
            className="cursor-pointer rounded-full mt-2"
            onClick={() => router.back()}
          >
            <ArrowLeft className="rtl:rotate-180 size-5" />
            {tCommon("back")}
          </Button>
        ) : (
          <AppDropdownMenu />
        )
      ) : (
        <AppLogo className="hidden sm:flex sm:ms-1.5" />
      )}

      <SearchInput className="hidden md:flex md:ms-10 lg:ms-4 me-auto rtl:mr-2" />
      {data?.user ? (
        isDetials ? (
          <p>{title || "No title"}</p>
        ) : (
          <AppHeaderEnd />
        )
      ) : (
        <AppHeaderAuthButtons />
      )}
    </header>
  );
};
