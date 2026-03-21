"use client";

import { Tabs, TABS_ITEMS } from "@/src/constants/tabs-sidebar";
import { cn } from "@latoon/ui/lib/utils";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useActiveTab } from "../hooks/use-active-tab";
import { useMediaQuery } from "../hooks/use-media-query";
import { useSearchParams } from "next/navigation";
import { useScrollDirection } from "../hooks/use-scroll-direction";
import { useEffect } from "react";

const AppTabs = ({ className }: { className?: string }) => {
  const t = useTranslations("Navigation");
  const { activeTab, currentRoute } = useActiveTab();
  const isMobile = useMediaQuery("(max-width:40rem)");
  const { scrollDirection } = useScrollDirection();

  const searchParams = useSearchParams();
  const view = searchParams.get("view") ?? "posts";

  useEffect(() => {}, []);

  if (!activeTab && currentRoute !== "feed") return null;

  const isActive = (value: Tabs) =>
    currentRoute === "feed" ? view === value : activeTab.value === value;

  return (
    <nav
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 sm:hidden",
        "border-t border-border/60 bg-background/70 backdrop-blur-lg h-18 mx-auto",
        "rounded-t-4xl transition-all duration-300 w-[calc(100%-0.7rem)]",
        className,
        isMobile && scrollDirection === "down" && "translate-y-30",
      )}
      aria-label="Main navigation"
    >
      <ul className="mx-auto flex items-stretch justify-between h-full px-2">
        {TABS_ITEMS.map(({ value, to, icon: Icon }) => {
          return (
            <li key={value} className="flex-1">
              <Link
                href={to}
                prefetch={false}
                className={cn(
                  "group flex flex-col items-center justify-center mt-3.5",

                  isActive(value) ? "text-primary" : "text-muted-foreground",
                )}
              >
                <div className="flex flex-col items-center justify-center">
                  <Icon
                    className={cn(
                      "h-6.5 w-6.5",
                      isActive(value)
                        ? "text-primary"
                        : "text-muted-foreground",
                    )}
                    strokeWidth={2}
                  />
                  <span className="text-[0.6rem] font-bold">
                    {t(value === "posts" ? "feed" : value)}
                  </span>
                  <span
                    className={cn(
                      "mb-0.5 h-1 w-4 rounded-full transition-colors duration-150",
                      isActive(value) ? "bg-primary" : "bg-transparent",
                    )}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default AppTabs;
