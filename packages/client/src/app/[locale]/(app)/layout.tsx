import { AppHeader } from "@/src/components/app-header";
import AppSidebar from "@/src/components/app-sidebar";
import AppTabs from "@/src/components/app-tabs";
import { Locale, LocaleParams } from "@/src/types/locale-type";
import { cn } from "@latoon/ui/lib/utils";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

export default function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LocaleParams;
}) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);

  return (
    <div
      className="flex flex-col max-h-dvh overflow-y-auto app-scrollbar-style scrollbar-w-0 sm:scrollbar-w-2"
      id="app-scroll-container"
    >
      <AppHeader />
      <AppTabs />
      <div className="flex relative overflow-x-clip">
        <AppSidebar />
        <main
          className={cn(
            `flex-1 w-full sm:border-s sm:border-t sm:rounded-ss-[1.8rem] overflow-hidden`,
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
