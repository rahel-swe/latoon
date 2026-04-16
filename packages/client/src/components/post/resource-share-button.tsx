import { useLocaleNumberFormatter } from '@/src/hooks/locale/use-locale-number-formatter';
import { useAuthRequiredAction } from '@/src/hooks/use-auth-required-action';
import { useShareResourceMutation } from '@/src/queries/shares-query';
import { ShareSummary } from '@/src/services/shares-service';
import { Button } from '@latoon/ui/components/button';
import { cn } from '@latoon/ui/lib/utils';
import type { ShareChannel } from '@contracts/shared/types/interaction-type';
import { ResourceType } from '@contracts/shared/types/resource-type';
import { Share2 } from 'lucide-react';
import { useState } from 'react';
import AuthRequiredDrawer from '../auth-required-drawer';
import ShareDrawer from '../share-drawer';

const ResourceShareButton = ({
   resourceId,
   resourceType,
   contentToShare,
   sharesSummary,
   className,
   iconClassName,
}: {
   resourceId: string;
   resourceType: ResourceType;
   contentToShare: string;
   sharesSummary: ShareSummary;
   className?: string;
   iconClassName?: string;
}) => {
   const [openShareDrawer, setOpenShareDrawer] = useState(false);
   const [optimisticCount, setOptimisticCount] = useState<number | null>(null);

   const { formatNumber } = useLocaleNumberFormatter();
   const { mutate: share, isPending: sharePending } =
      useShareResourceMutation(resourceType);
   const { requireAuth, openAuthDrawer, setOpenAuthDrawer } =
      useAuthRequiredAction();

   const sharesCount = optimisticCount ?? sharesSummary?.count ?? 0;

   const handleShare = (channel: ShareChannel) => {
      if (!requireAuth(true)) return;

      const previousCount = sharesCount;

      setOptimisticCount(previousCount + 1);

      share(
         { resourceId, channel },
         {
            onSuccess: (data) => {
               setOptimisticCount(data.data.count);
            },
            onError: () => {
               setOptimisticCount(previousCount);
            },
         }
      );
   };

   return (
      <div className="flex items-center">
         <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setOpenShareDrawer(true)}
            aria-label="Share resource"
            className={cn(
               'cursor-pointer hover:bg-transparent min-w-6 w-min rounded-full hover:text-foreground',
               className
            )}
         >
            <Share2 className={cn('size-5', iconClassName)} />
         </Button>
         {sharesCount ? (
            <span className="text-xs">{formatNumber(sharesCount)}</span>
         ) : null}
         <ShareDrawer
            contentToShare={contentToShare}
            open={openShareDrawer}
            onOpenChange={setOpenShareDrawer}
            onShare={handleShare}
            isSharing={sharePending}
         />
         <AuthRequiredDrawer
            open={openAuthDrawer}
            onOpenChange={setOpenAuthDrawer}
         />
      </div>
   );
};

export default ResourceShareButton;
