import { useMemo } from "react";
import { usePathname } from "../i18n/navigation";
import { TABS_ITEMS } from "../constants/tabs-sidebar";

export const useActiveTab = () => {
  const pathname = usePathname();
  const currentRoute = useMemo(
    () => pathname.split("/").pop() ?? "",
    [pathname],
  );

  const tabsMap = useMemo(
    () => Object.fromEntries(TABS_ITEMS.map((tab) => [tab.value, tab])),
    [],
  );
  const activeTab = tabsMap[currentRoute];

  return { activeTab, currentRoute };
};
