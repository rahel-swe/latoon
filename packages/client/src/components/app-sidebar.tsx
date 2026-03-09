"use client";

import { Tabs, TabsList, TabsTrigger } from "@latoon/ui/components/tabs";
import { cn } from "@latoon/ui/lib/utils";
import { SIDEBAR_ITEMS } from "@/src/constants/tabs-sidebar";
import { usePathname, useSearchParams } from "next/navigation";
import CreateOverlay from "./create-overlay";
import { Button } from "@latoon/ui/components/button";
import { Plus } from "lucide-react";
import { useMediaQuery } from "@/src/hooks/use-media-query";
import { Link } from "../i18n/navigation";
import { useTranslations } from "next-intl";
import { useScrollDirection } from "../hooks/use-scroll-direction";

const AppSidebar = () => {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const isMobile = useMediaQuery("(max-width:40rem)");
  const { scrollDirection } = useScrollDirection();

  const searchParams = useSearchParams();
  const view = searchParams.get("view");

  const activeTab =
    SIDEBAR_ITEMS.find((tab) => pathname.split("/").pop() === tab.value)
      ?.value ?? "";

  if (isMobile && view === "map") return null;

  if (isMobile)
    return (
      <CreateOverlay
        triggerSlot={
          <Button
            size="icon-lg"
            className={cn(
              "fixed bottom-22 right-6 z-50 rounded-sm transition-transform duration-300 scale-100",
              scrollDirection === "down" && "scale-0",
            )}
          >
            <Plus className="size-6" />
          </Button>
        }
      />
    );
  else
    return (
      <Tabs
        className={cn(
          "sm:sticky max-h-screen top-18 sm:h-[calc(100vh-4.5rem)] hidden sm:block",
        )}
        value={activeTab}
        orientation="vertical"
      >
        <TabsList
          variant={"line"}
          className="flex items-center justify-start mt-4 gap-3 w-22"
        >
          <CreateOverlay
            triggerSlot={
              <Button size="icon-lg" className="rounded-sm">
                <Plus className="size-5" />
              </Button>
            }
          />
          {SIDEBAR_ITEMS.map(({ value, to, icon: Icon }) => (
            <TabsTrigger key={value} value={value} className="group px-4">
              <Link
                href={to}
                className="group flex flex-col items-center gap-0.5 text-center mx-auto"
              >
                <Icon className="size-7" />
                <span
                  className="text-[0.73rem] rtl:text-sm 
                font-semibold text-wrap"
                >
                  {t(value === "posts" ? "feed" : value)}
                </span>
              </Link>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    );
};

export default AppSidebar;
