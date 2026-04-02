import { useLocaleNumberFormatter } from "@/src/hooks/locale/use-locale-number-formatter";
import { useShareResourceMutation } from "@/src/queries/shares-query";
import { ShareSummary } from "@/src/services/shares-service";
import { Button } from "@latoon/ui/components/button";
import { cn } from "@latoon/ui/lib/utils";
import { ShareChannel } from "@contracts/shared/types/post-type";
import { ResourceType } from "@contracts/shared/types/resource-type";
import { Share2 } from "lucide-react";
import { useState } from "react";
import ShareDrawer from "../share-drawer";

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
  const [open, setOpen] = useState(false);
  const [optimisticCount, setOptimisticCount] = useState<number | null>(null);

  const { formatNumber } = useLocaleNumberFormatter();
  const { mutate: share, isPending: sharePending } =
    useShareResourceMutation(resourceType);

  const sharesCount = optimisticCount ?? sharesSummary?.count ?? 0;

  const handleShare = (channel: ShareChannel) => {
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
      },
    );
  };

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => setOpen(true)}
        aria-label="Share resource"
        className={cn(
          "cursor-pointer hover:bg-transparent gap-1 rounded-full px-2 hover:text-foreground",
          className,
        )}
      >
        <Share2 className={cn("size-5", iconClassName)} />
        {sharesCount ? (
          <span className="text-xs">{formatNumber(sharesCount)}</span>
        ) : null}
      </Button>
      <ShareDrawer
        contentToShare={contentToShare}
        open={open}
        onOpenChange={setOpen}
        onShare={handleShare}
        isSharing={sharePending}
      />
    </>
  );
};

export default ResourceShareButton;
