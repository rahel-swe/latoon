"use client";

import { authClient } from "@/src/lib/auth-client";
import { Button } from "@latoon/ui/components/button";
import { Search, Bell } from "lucide-react";
import Link from "next/link";
import ProfileMenu from "./profile-menu";
import LocaleSwitcher from "./locale-switcher";
import AppHeaderRightSkeleton from "./skeletons/app-header-right-skeleton";
import { useTranslations } from "next-intl";

const AppHeaderRight = () => {
  const { isPending, data } = authClient.useSession();
  const t = useTranslations("Auth");

  if (isPending) return <AppHeaderRightSkeleton />;

  return (
    <div>
      {!data?.user ? (
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="px-5">
            <Link href="/sign-in">{t("signIn.submit")}</Link>
          </Button>
          <Button asChild variant="outline" className="px-4">
            <Link href="/sign-up">{t("signUp.submit")}</Link>
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-x-2 sm:gap-x-3">
          <LocaleSwitcher className="dark:border-0 hidden [@media(min-width:27rem)]:flex" />
          <Link href={"/search"} className="sm:hidden">
            <Button variant={"secondary"} size="icon-lg">
              <Search className="size-4.5" />
            </Button>
          </Link>

          <Link href={"/notifications"}>
            <Button variant={"secondary"} size="icon-lg">
              <Bell className="size-4.5" />
            </Button>
          </Link>
          <ProfileMenu />
        </div>
      )}
    </div>
  );
};

export default AppHeaderRight;
