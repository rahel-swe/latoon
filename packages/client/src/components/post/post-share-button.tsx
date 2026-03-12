import { Button } from "@latoon/ui/components/button";
import { Share2 } from "lucide-react";
import { useState } from "react";
import ShareDrawer from "../share-drawer";

const PostShareButton = ({ postId }: { postId: string }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button size={"icon"} variant={"ghost"} onClick={() => setOpen(true)}>
        <Share2 />
      </Button>
      <ShareDrawer
        contentToShare={`/feed/${postId}`}
        open={open}
        onOpenChange={() => setOpen(false)}
      />
    </>
  );
};

export default PostShareButton;
