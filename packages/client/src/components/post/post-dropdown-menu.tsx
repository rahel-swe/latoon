"use client";

import { authClient } from "@/src/lib/auth-client";
import type { AppFile, Location } from "@contracts/shared/types/entities-type";
import type { EventType, EventStatus } from "@contracts/shared/types/post-type";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@latoon/ui/components/dropdown-menu";
import { toast } from "@latoon/ui/components/sonner";
import { Flag, MoreVertical } from "lucide-react";
import { useTranslations } from "next-intl";
import PostMenuDeleteItem from "./post-menu-delete-item";
import PostMenuEditItem from "./post-menu-edit-item";
import PostMenuLocationItem from "./post-menu-location-item";
import PostMenuMarkItem from "./post-menu-mark-item";
import PostMenuCopyLinkItem from "./post-menu-copy-link-item";

type PostDropdownMenuProps = {
  media?: AppFile[];
  authorId: string;
  postId: string;
  postType?: EventType;
  currentStatus?: EventStatus;
  location?: Location;
};

const PostDropdownMenu = ({
  authorId,
  postId,
  media,
  currentStatus,
  postType,
  location,
}: PostDropdownMenuProps) => {
  const { data, isPending } = authClient.useSession();
  const tCommon = useTranslations("Common.toast");

  if (isPending) return;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="mx-2 focus-visible:border-none cursor-pointer">
        <MoreVertical className="size-5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="me-6 sm:me-12 lg:me-16">
        {data?.user.id !== authorId && (
          <DropdownMenuItem onClick={() => toast.info(tCommon("comingSoon"))}>
            <Flag /> Report
          </DropdownMenuItem>
        )}

        {data?.user.id === authorId && (
          <div>
            <PostMenuMarkItem postId={postId} currentStatus={currentStatus} />
            <PostMenuEditItem postId={postId} />
            <PostMenuDeleteItem postId={postId} media={media} />
          </div>
        )}

        <PostMenuLocationItem location={location} postType={postType} />
        <PostMenuCopyLinkItem postId={postId} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PostDropdownMenu;
