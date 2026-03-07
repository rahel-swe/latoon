"use client";

import { TABS_ITEMS } from "@/src/constants/tabs-sidebar";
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
  const { activeTab } = useActiveTab();
  const isMobile = useMediaQuery("(max-width:40rem)");
  const { scrollDirection } = useScrollDirection();

  const searchParams = useSearchParams();
  const view = searchParams.get("view");

  useEffect(() => {}, []);

  if (!activeTab || view === "map") return null;

  return (
    <nav
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 sm:hidden",
        "border-t border-border/60 bg-background/90 backdrop-blur-lg",
        "pb-[calc(env(safe-area-inset-bottom,0)+0.25rem)] pt-1.5 rounded-t-4xl transition-all duration-300",
        className,
        isMobile && scrollDirection === "down" && "translate-y-30",
      )}
      aria-label="Main navigation"
    >
      <ul className="mx-auto flex items-stretch justify-between px-2">
        {TABS_ITEMS.map(({ value, to, icon: Icon }) => {
          const isActive = activeTab.value === value;

          return (
            <li key={value} className="flex-1">
              <Link
                href={to}
                prefetch={false}
                className={cn(
                  "group flex h-15 flex-col items-center justify-center",

                  isActive ? "text-primary" : "text-muted-foreground",
                )}
              >
                <div className="flex flex-col items-center justify-center">
                  <Icon
                    className={cn(
                      "h-6.5 w-6.5",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                    strokeWidth={2}
                  />
                  <span className="text-[0.7rem] font-bold">{t(value)}</span>
                  <span
                    className={cn(
                      "mb-0.5 h-1 w-4 rounded-full transition-colors duration-150",
                      isActive ? "bg-primary" : "bg-transparent",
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
