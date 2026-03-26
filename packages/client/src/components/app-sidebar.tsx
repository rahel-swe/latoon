"use client";

import { SIDEBAR_ITEMS } from "@/src/constants/tabs-sidebar";
import { useMediaQuery } from "@/src/hooks/use-media-query";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@latoon/ui/components/tooltip";
import { cn } from "@latoon/ui/lib/utils";
import { useTranslations } from "next-intl";
import { useSearchParams, useSelectedLayoutSegment } from "next/navigation";
import { Link } from "../i18n/navigation";
import CreateOverlay from "./create-overlay";
import SignOutButton from "./sign-out-button";
import { motion } from "framer-motion";
import AppLogo from "./app-logo";

const AppSidebar = () => {
  const t = useTranslations("Navigation");
  const isMobile = useMediaQuery("(max-width:640px)");

  const searchParams = useSearchParams();
  const view = searchParams.get("view");

  const segment = useSelectedLayoutSegment();

  const isActive = (value: string) => {
    if (value === "posts") return segment === "feed";
    return segment === value;
  };

  if (isMobile && view === "map") return null;

  if (isMobile) return null;

  return (
    <div
      className={cn(
        "hidden sm:flex sm:flex-col h-full min-h-0 w-16 items-center py-4 gap-y-4 border-e",
      )}
    >
      <AppLogo title={false} className="mt-1" />
      <div className="mt-2">
        <CreateOverlay />
      </div>

      <div
        id="sidebar-indicator"
        className="flex-1 min-h-0 w-full overflow-y-auto app-scrollbar-style scrollbar-track-rounded-full scrollbar-w-0.5 flex flex-col items-center gap-y-5"
      >
        {SIDEBAR_ITEMS.map(({ value, to, icon: Icon }) => {
          const active = isActive(value);

          return (
            <Tooltip key={value}>
              <TooltipTrigger asChild>
                <Link href={to} className="relative">
                  {/* Indicator */}
                  {active && (
                    <motion.span
                      layoutId="sidebar-indicator"
                      className="absolute -right-2 h-6 w-1 rounded-full bg-primary"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 35,
                      }}
                    />
                  )}

                  <div
                    className={cn(
                      "transition-all duration-200",
                      active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    <Icon className="size-6" />
                  </div>
                </Link>
              </TooltipTrigger>

              <TooltipContent side="right">
                {t(value === "posts" ? "feed" : value)}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
      <SignOutButton
        iconClassName="size-4"
        className="min-h-10 min-w-10 rounded-full w-min"
      />
    </div>
  );
};

export default AppSidebar;
