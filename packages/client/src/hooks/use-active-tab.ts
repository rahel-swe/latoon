import { useMemo } from "react";
import { usePathname } from "../i18n/navigation";
import { SIDEBAR_ITEMS, TABS_ITEMS } from "../constants/tabs-sidebar";
import { useMediaQuery } from "./use-media-query";

export const useActiveTab = () => {
  const pathname = usePathname();
  const isMobile = useMediaQuery("(max-width: 640px)");

  const currentRoute = useMemo(
    () => pathname.split("/").pop() ?? "",
    [pathname],
  );

  const tabs = isMobile ? TABS_ITEMS : SIDEBAR_ITEMS;
  const tabsMap = useMemo(
    () => Object.fromEntries(tabs.map((tab) => [tab.value, tab])),
    [tabs],
  );
  const activeTab = tabsMap[currentRoute];

  return { activeTab, currentRoute };
};
