"use client";

import { authClient } from "@/src/lib/auth-client";
import {
  LogOut,
  User,
  BookmarkCheck,
  CircleGauge,
  Settings,
  CircleQuestionMark,
} from "lucide-react";
import { ModeToggle } from "./mode-toggle";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@latoon/ui/components/menubar";
import UserAvatar from "./user-avatar";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@latoon/ui/lib/utils";

const menuItems = [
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

const ProfileMenu = ({ className }: { className?: string }) => {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();

  if (isPending) return <p>Pending...</p>;

  return (
    <Menubar className="border-none p-0 shadow-none">
      <MenubarMenu>
        <MenubarTrigger
          aria-label="Profile menu"
          className={cn(
            "rounded-sm border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer px-0",
            className,
          )}
        >
          <UserAvatar className="size-10 sm:size-10.5" />
        </MenubarTrigger>

        <MenubarContent className="me-2 min-w-50">
          <div>
            <ModeToggle className="scale-80 md:scale-90" />
          </div>

          <MenubarSeparator />

          {menuItems.map(({ title, url, icon: Icon }) => (
            <Link
              key={title}
              href={url === "/users" ? url + `/${data?.user.id}` : url}
            >
              <MenubarItem>
                <Icon className="" /> {title}
              </MenubarItem>
            </Link>
          ))}

          <MenubarSeparator />

          <MenubarItem
            onClick={async () => {
              await authClient.signOut();
              router.replace("/sign-in");
            }}
          >
            <LogOut /> Sign Out
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default ProfileMenu;
