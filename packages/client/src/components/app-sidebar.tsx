"use client";

import { SIDEBAR_ITEMS } from "@/src/constants/tabs-sidebar";
import { useMediaQuery } from "@/src/hooks/use-media-query";
import { Tabs, TabsList, TabsTrigger } from "@latoon/ui/components/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@latoon/ui/components/tooltip";
import { cn } from "@latoon/ui/lib/utils";
import { useTranslations } from "next-intl";
import { usePathname, useSearchParams } from "next/navigation";
import { Link } from "../i18n/navigation";
import CreateOverlay from "./create-overlay";
import SignOutButton from "./sign-out-button";

const AppSidebar = () => {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const isMobile = useMediaQuery("(max-width:40rem)");

  const searchParams = useSearchParams();
  const view = searchParams.get("view");

  const activeTab =
    SIDEBAR_ITEMS.find((tab) => pathname.split("/").pop() === tab.value)
      ?.value ?? "";

  if (isMobile && view === "map") return null;

  if (isMobile) return <CreateOverlay />;
  else
    return (
      <Tabs
        className={cn(
          "sm:sticky max-h-screen top-18 hidden sm:block app-scrollbar-style scrollbar-w-0",
        )}
        value={activeTab}
        orientation="vertical"
      >
        <TabsList
          variant="line"
          className="flex items-center justify-start h-full w-20"
        >
          <CreateOverlay />

          <div className="flex flex-col items-center justify-start mt-4 gap-y-2.5 h-full">
            {SIDEBAR_ITEMS.map(({ value, to, icon: Icon }) => (
              <Tooltip key={value}>
                <TooltipTrigger asChild>
                  <TabsTrigger
                    value={value}
                    className={cn(
                      "group px-4 flex flex-col items-center gap-0.5 text-center mx-auto",
                      "data-[state=active]:text-primary data-[state=active]:bg-muted",
                    )}
                    asChild
                  >
                    <Link href={to}>
                      <Icon className="size-7" />
                    </Link>
                  </TabsTrigger>
                </TooltipTrigger>
                <TooltipContent side="right">
                  {t(value === "posts" ? "feed" : value)}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>

          <SignOutButton
            iconClassName="size-4"
            className="mt-auto mt-3 min-h-10 min-w-10 rounded-full w-min"
          />
        </TabsList>
      </Tabs>
    );
};

export default AppSidebar;
