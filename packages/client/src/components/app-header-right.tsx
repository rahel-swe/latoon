"use client";

import { Button } from "@latoon/ui/components/button";
import { Bell, Search, Settings } from "lucide-react";
import Link from "next/link";
import LocaleSwitcher from "./locale-switcher";
import ProfileMenu from "./profile-menu";

const AppHeaderRight = () => {
  return (
    <div className="flex items-center gap-x-2 sm:gap-x-0 border sm:border-0 sm:bg-transparent backdrop-blur-xl px-3 sm:px-0 py-1.5 rounded-full bg-secondary/50 divide-x">
      <LocaleSwitcher
        className="hidden sm:flex dark:bg-transparent me-2"
        showIcon={true}
        showLabel={true}
      />
      <Link href={"/settings"} className="hidden sm:block">
        <Button
          variant={"ghost"}
          size="icon-lg"
          className="hover:bg-secondary/30"
        >
          <Settings className="size-6" />
        </Button>
      </Link>
      <Link href={"/search"} className="md:hidden">
        <Button
          variant={"ghost"}
          size="icon-lg"
          className="hover:bg-secondary/30"
        >
          <Search className="size-6" />
        </Button>
      </Link>

      <Link href={"/notifications"}>
        <Button
          variant={"ghost"}
          size="icon-lg"
          className="hover:bg-secondary/30"
        >
          <Bell className="size-6" />
        </Button>
      </Link>
      <ProfileMenu className="sm:ms-1.5" />
    </div>
  );
};

export default AppHeaderRight;
