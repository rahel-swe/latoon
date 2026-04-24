'use client';

import type { ShareChannel } from '@contracts/shared/types/interaction-type';
import { Button } from '@latoon/ui/components/button';
import {
   Drawer,
   DrawerClose,
   DrawerContent,
   DrawerFooter,
   DrawerTitle,
} from '@latoon/ui/components/drawer';
import { Facebook, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { XIcon } from '../constants/x-icon';
import { CURRENT_CLIENT_URL } from '../lib/api-client';
import DrawerCloseButton from './drawer-close-button';
import CopyLinkButton from './post/copy-link-button';

interface ShareDrawerProps {
   contentToShare: string;
   open: boolean;
   onOpenChange: (open: boolean) => void;
   onShare?: (channel: ShareChannel) => void;
   isSharing?: boolean;
}

type SocialPlatform = {
   channel: ShareChannel;
   icon: React.ReactNode;
   action: (url: string) => void;
};

const buildShareUrl = (path: string) => `${CURRENT_CLIENT_URL}${path}`;

const socialPlatforms: SocialPlatform[] = [
   {
      channel: 'twitter',
      icon: <XIcon className="h-4 w-4" />,
      action: (url: string) =>
         window.open(
            `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`,
            '_blank',
            'noopener,noreferrer'
         ),
   },
   {
      channel: 'facebook',
      icon: <Facebook className="h-4 w-4" />,
      action: (url: string) =>
         window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
            '_blank',
            'noopener,noreferrer'
         ),
   },
   {
      channel: 'linkedin',
      icon: <Linkedin className="h-4 w-4" />,
      action: (url: string) =>
         window.open(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
            '_blank',
            'noopener,noreferrer'
         ),
   },
   {
      channel: 'email',
      icon: <Mail className="h-4 w-4" />,
      action: (url: string) =>
         (window.location.href = `mailto:?subject=Check this out&body=${encodeURIComponent(url)}`),
   },
   {
      channel: 'whatsapp',
      icon: <MessageCircle className="h-4 w-4" />,
      action: (url: string) =>
         window.open(
            `https://api.whatsapp.com/send?text=${encodeURIComponent(url)}`,
            '_blank',
            'noopener,noreferrer'
         ),
   },
];

export const ShareDrawer: React.FC<ShareDrawerProps> = ({
   contentToShare,
   open,
   onOpenChange,
   onShare,
   isSharing = false,
}) => {
   const shareUrl = React.useMemo(
      () => buildShareUrl(contentToShare),
      [contentToShare]
   );
   const tCommon = useTranslations('Common');

   return (
      <Drawer open={open} onOpenChange={onOpenChange}>
         <DrawerContent className={'max-w-lg mx-auto px-6'}>
            <DrawerTitle className="mb-3 mt-2 mx-auto">
               {tCommon('share')}
            </DrawerTitle>

            <div className="flex flex-wrap gap-4 justify-center items-center">
               <CopyLinkButton
                  path={shareUrl}
                  variant="outline"
                  size="lg"
                  disabled={isSharing}
                  onCopied={() => onShare?.('copy_link')}
               />
               {socialPlatforms.map((platform, idx) => (
                  <Button
                     key={idx}
                     variant="outline"
                     size="lg"
                     disabled={isSharing}
                     onClick={() => {
                        platform.action(shareUrl);
                        onShare?.(platform.channel);
                     }}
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
