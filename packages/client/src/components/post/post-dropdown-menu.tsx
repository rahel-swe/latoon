"use client";

import { authClient } from "@/src/lib/auth-client";
import type {
  PostStatus,
  EventType,
} from "@contracts/shared/types/post-types";
import type { AppFile, Location } from "@contracts/shared/types/entities-type";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@latoon/ui/components/dropdown-menu";
import { toast } from "@latoon/ui/components/sonner";
import { Flag, MoreVertical, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";
import PostMenuDeleteItem from "./post-menu-delete-item";
import PostMenuEditItem from "./post-menu-edit-item";
import PostMenuLocationItem from "./post-menu-location-item";
import PostMenuMarkItem from "./post-menu-mark-item";

type PostDropdownMenuProps = {
  media?: AppFile[];
  authorId: string;
  postId: string;
  postType?: EventType;
  currentStatus?: PostStatus;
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
  const tPostMenu = useTranslations("Feed.postMenu");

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
        <DropdownMenuItem>
          <Share2 />
          {tPostMenu("sharePost")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PostDropdownMenu;
