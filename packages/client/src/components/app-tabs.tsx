"use client";

import { Tabs, TABS_ITEMS } from "@/src/constants/tabs-sidebar";
import { cn } from "@latoon/ui/lib/utils";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useActiveTab } from "../hooks/use-active-tab";
import { useMediaQuery } from "../hooks/use-media-query";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useAppScroll } from "../hooks/use-app-scroll";
import { motion } from "framer-motion";
import CreateOverlay from "./create-overlay";

const AppTabs = ({ className }: { className?: string }) => {
  const t = useTranslations("Navigation");
  const { activeTab, currentRoute } = useActiveTab();
  const isMobile = useMediaQuery("(max-width:40rem)");
  const { scrollDirection } = useAppScroll();

  const searchParams = useSearchParams();
  const view = searchParams.get("view") ?? "posts";

  useEffect(() => {}, []);

  if (!activeTab && currentRoute !== "feed") return null;

  const isActive = (value: Tabs) =>
    currentRoute === "feed" ? view === value : activeTab.value === value;

  return (
    <motion.nav
      initial={false}
      animate={{
        y: isMobile && scrollDirection === "down" ? 100 : 0,
        opacity: isMobile && scrollDirection === "down" ? 0.8 : 1,
        scale: isMobile && scrollDirection === "down" ? 0.96 : 1,
      }}
      transition={{
        y: { type: "spring", stiffness: 260, damping: 25 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.25 },
      }}
      className={cn(
        "fixed inset-x-0 bottom-2 z-30 sm:hidden",
        "h-18 flex items-center mx-2 gap-x-2",
        className,
      )}
      aria-label="Main navigation"
    >
      <ul
        className="mx-auto flex items-stretch justify-between rounded-full w-[calc(100%-0.7rem)] h-full px-2 flex-1
  border border-border/50
  bg-background/60 backdrop-blur-2xl
  shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
        id="tab-indicator"
      >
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
                  {isActive(value) && (
                    <motion.span
                      layoutId="tab-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 35,
                      }}
                      className="mb-0.5 h-1 w-4 rounded-full bg-primary"
                    />
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <CreateOverlay />
    </motion.nav>
  );
};

export default AppTabs;
