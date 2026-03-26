import { AppHeader } from "@/src/components/app-header";
import AppSidebar from "@/src/components/app-sidebar";
import AppTabs from "@/src/components/app-tabs";
import { ScrollProvider } from "@/src/providers/scroll-provider";
import { Locale, LocaleParams } from "@/src/types/locale-type";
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
    <ScrollProvider>
      <div
        id="app-scroll-container"
        className="flex h-dvh min-h-0 overflow-y-auto sm:scrollbar-w-2"
      >
        <AppTabs />
        <AppSidebar />

        <div className="flex flex-col min-h-0 flex-1 sm:overflow-hidden sm:pe-1 sm:pb-1">
          <AppHeader />
          <main className="flex-1 min-h-0  sm:overflow-hidden sm:rounded-xl sm:border">
            {children}
          </main>
        </div>
      </div>
    </ScrollProvider>
  );
}
