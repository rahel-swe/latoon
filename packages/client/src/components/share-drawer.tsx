"use client";

import { Button } from "@latoon/ui/components/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@latoon/ui/components/drawer";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@latoon/ui/components/input-group";
import { Facebook, Linkedin, Mail, MessageCircle, Twitter } from "lucide-react";
import * as React from "react";
import { APP_LINK } from "../lib/api-client";
import DrawerCloseButton from "./drawer-close-button";
import CopyLinkButton from "./post/copy-link-button";

interface ShareDrawerProps {
  contentToShare: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type SocialPlatform = {
  label: string;
  icon: React.ReactNode;
  action: (url: string) => void;
};

const buildShareUrl = (path: string) => `${APP_LINK}${path}`;

const socialPlatforms: SocialPlatform[] = [
  {
    label: "Twitter / X",
    icon: <Twitter className="h-4 w-4" />,
    action: (url: string) =>
      window.open(
        `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer",
      ),
  },
  {
    label: "Facebook",
    icon: <Facebook className="h-4 w-4" />,
    action: (url: string) =>
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer",
      ),
  },
  {
    label: "LinkedIn",
    icon: <Linkedin className="h-4 w-4" />,
    action: (url: string) =>
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer",
      ),
  },
  {
    label: "Email",
    icon: <Mail className="h-4 w-4" />,
    action: (url: string) =>
      (window.location.href = `mailto:?subject=Check this out&body=${encodeURIComponent(url)}`),
  },
  {
    label: "WhatsApp",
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

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className={"sm:max-w-2xl sm:mx-auto gap-4 px-6 md:px-12"}>
        <DrawerHeader>
          <DrawerTitle>Share this page</DrawerTitle>
          <DrawerDescription>
            Copy the link or share it directly to your favorite social
            platforms.
          </DrawerDescription>
        </DrawerHeader>

        <InputGroup>
          <InputGroupInput
            value={shareUrl}
            readOnly
            className="text-xs sm:text-sm "
          />
          <InputGroupAddon align="inline-end">
            <CopyLinkButton link={shareUrl} />
          </InputGroupAddon>
        </InputGroup>

        <div className="flex flex-wrap gap-3 justify-center items-center">
          {socialPlatforms.map((platform) => (
            <Button
              key={platform.label}
              variant="outline"
              size="sm"
              onClick={() => platform.action(shareUrl)}
            >
              {platform.icon}
              <span className="truncate">{platform.label}</span>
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
