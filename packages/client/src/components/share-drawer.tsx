"use client";

import { Button } from "@latoon/ui/components/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTitle,
} from "@latoon/ui/components/drawer";
import { Facebook, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import * as React from "react";
import { XIcon } from "../constants/x-icon";
import { APP_LINK } from "../lib/api-client";
import DrawerCloseButton from "./drawer-close-button";
import CopyLinkButton from "./post/copy-link-button";

interface ShareDrawerProps {
  contentToShare: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type SocialPlatform = {
  icon: React.ReactNode;
  action: (url: string) => void;
};

const buildShareUrl = (path: string) => `${APP_LINK}${path}`;

const socialPlatforms: SocialPlatform[] = [
  {
    icon: <XIcon className="h-4 w-4" />,
    action: (url: string) =>
      window.open(
        `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer",
      ),
  },
  {
    icon: <Facebook className="h-4 w-4" />,
    action: (url: string) =>
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer",
      ),
  },
  {
    icon: <Linkedin className="h-4 w-4" />,
    action: (url: string) =>
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer",
      ),
  },
  {
    icon: <Mail className="h-4 w-4" />,
    action: (url: string) =>
      (window.location.href = `mailto:?subject=Check this out&body=${encodeURIComponent(url)}`),
  },
  {
    icon: <MessageCircle className="h-4 w-4" />,
    action: (url: string) =>
      window.open(
        `https://api.whatsapp.com/send?text=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer",
      ),
  },
];

export const ShareDrawer: React.FC<ShareDrawerProps> = ({
  contentToShare,
  open,
  onOpenChange,
}) => {
  const shareUrl = React.useMemo(
    () => buildShareUrl(contentToShare),
    [contentToShare],
  );
  const tCommon = useTranslations("Common");

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className={"max-w-lg mx-auto px-6"}>
        <DrawerTitle className="mb-3 mt-2 mx-auto">
          {tCommon("share")}
        </DrawerTitle>

        <div className="flex flex-wrap gap-4 justify-center items-center">
          <CopyLinkButton path={shareUrl} variant="outline" size="lg" />
          {socialPlatforms.map((platform, idx) => (
            <Button
              key={idx}
              variant="outline"
              size="lg"
              onClick={() => platform.action(shareUrl)}
            >
              {platform.icon}
            </Button>
          ))}
        </div>

        <DrawerFooter className="shrink">
          <DrawerClose asChild>
            <DrawerCloseButton />
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};
export default ShareDrawer;
