"use client";

import { Button } from "@latoon/ui/components/button";
import { Bell, Search, Settings } from "lucide-react";
import Link from "next/link";
import LocaleSwitcher from "./locale-switcher";
import ProfileMenu from "./profile-menu";

const AppHeaderEnd = () => {
  return (
    <div className="flex items-center gap-x-2 sm:gap-x-0 border sm:border-0 sm:bg-transparent backdrop-blur-xl px-3 sm:px-0 py-1.5 rounded-full bg-secondary/50 divide-x sm:divide-x-0">
      <LocaleSwitcher className="hidden sm:flex me-2 py-5 rounded-full" />
      <Link href={"/settings"} className="hidden sm:block">
        <Button
          variant={"ghost"}
          size="icon-lg"
          className="dark:hover:bg-secondary/0 hover:bg-secondary/0 text-muted-foreground"
        >
          <Settings className="size-6" />
        </Button>
      </Link>
      <Link href={"/search"} className="md:hidden">
        <Button
          variant={"ghost"}
          size="icon-lg"
          className="dark:hover:bg-secondary/0 hover:bg-secondary/0 text-muted-foreground"
        >
          <Search className="size-6" />
        </Button>
      </Link>

      <Link href={"/notifications"}>
        <Button
          variant={"ghost"}
          size="icon-lg"
          className="dark:hover:bg-secondary/0 hover:bg-secondary/0 text-muted-foreground"
        >
          <Bell className="size-6" />
        </Button>
      </Link>
      <ProfileMenu className="sm:ms-1.5" />
    </div>
  );
};

export default AppHeaderEnd;
