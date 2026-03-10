import React, { useState } from "react";
import { ShareDrawer } from "../share-drawer";
import { DropdownMenuItem } from "@latoon/ui/components/dropdown-menu";
import { Share2 } from "lucide-react";
import { useTranslations } from "next-intl";

const PostMenuShareItem = ({ postId }: { postId: string }) => {
  const tPostMenu = useTranslations("Feed.postMenu");
  const [open, setOpen] = useState(false);

  return (
    <>
      <DropdownMenuItem
        onSelect={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
      >
        <Share2 />
        {tPostMenu("sharePost")}
      </DropdownMenuItem>
      <ShareDrawer
        contentToShare={`/feed/${postId}`}
        open={open}
        onOpenChange={() => setOpen(false)}
      />
    </>
  );
};

export default PostMenuShareItem;
