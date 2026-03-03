"use client";

import { useUpdatePostMutation } from "@/src/queries/post-query";
import { Check } from "lucide-react";
import type { PostStatus } from "@contracts/shared/types/post-types";
import { DropdownMenuItem } from "@latoon/ui/components/dropdown-menu";
import { useTranslations } from "next-intl";
import { Spinner } from "@latoon/ui/components/spinner";

const PostMenuMarkItem = ({
  postId,
  currentStatus,
}: {
  postId: string;
  currentStatus?: PostStatus;
}) => {
  const { mutate, isPending } = useUpdatePostMutation();
  const tPostMenu = useTranslations("Feed.postMenu");

  if (!currentStatus) return null;

  const handleStatus = () => {
    const nextStatus = currentStatus === "resolved" ? "active" : "resolved";

    mutate({
      id: postId,
      status: nextStatus,
    });
  };

  return (
    <DropdownMenuItem
      onClick={handleStatus}
      className="capitalize"
      disabled={isPending}
    >
      {isPending ? <Spinner /> : <Check />}
      {currentStatus === "resolved"
        ? tPostMenu("statusAction.markActive")
        : tPostMenu("statusAction.markResolved")}
    </DropdownMenuItem>
  );
};

export default PostMenuMarkItem;
