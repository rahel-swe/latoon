"use client";

import { authClient } from "@/src/lib/auth-client";
import { Button } from "@latoon/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@latoon/ui/components/dropdown-menu";
import { MenubarSeparator } from "@latoon/ui/components/menubar";
import { cn } from "@latoon/ui/lib/utils";
import {
  BookmarkCheck,
  ChartNoAxesGantt,
  CircleGauge,
  CircleQuestionMark,
  LogOut,
  Settings,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppMenuThemeItem from "./app-menu-theme-item";
import { useState } from "react";
import LocaleSwitcher from "./locale-switcher";
import AppMenuLanguageSwitcherItem from "./app-menu-language-switcher-item";

const APP_MENU_ITEMS = [
  { title: "Your Profile", url: "/users", icon: User },
  { title: "Saved", url: "/saved-items", icon: BookmarkCheck },
  { title: "Dashboard", url: "/dashboard", icon: CircleGauge },
  { title: "Settings", url: "/settings", icon: Settings },
  {
    title: " Help & Support",
    url: "/get-help",
    icon: CircleQuestionMark,
  },
];

const AppDropdownMenu = ({ className }: { className?: string }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data, isPending } = authClient.useSession();

  if (isPending) return <p>Pending...</p>;

  return (
    <DropdownMenu open={open} onOpenChange={(o) => setOpen(o)}>
      <DropdownMenuTrigger aria-label="Profile menu" asChild>
        <Button
          variant={"outline"}
          size={"icon-lg"}
          className={cn("cursor-pointer rounded-full size-12", className)}
        >
          {open ? (
            <X strokeWidth={3} className="size-5" />
          ) : (
            <ChartNoAxesGantt strokeWidth={3} className="size-5" />
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="ms-4.5 min-w-44">
        <AppMenuLanguageSwitcherItem />
        <MenubarSeparator />

        <AppMenuThemeItem />
        <MenubarSeparator />

        {APP_MENU_ITEMS.map(({ title, url, icon: Icon }) => (
          <Link
            key={title}
            href={url === "/users" ? url + `/${data?.user.id}` : url}
          >
            <DropdownMenuItem className="text-sm py-2 rounded-xl">
              <Icon className="size-5.5" /> {title}
            </DropdownMenuItem>
          </Link>
        ))}

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={async () => {
            await authClient.signOut();
            router.replace("/sign-in");
          }}
          variant="destructive"
          className="text-sm"
        >
          <LogOut className="size-5.5" /> Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AppDropdownMenu;
