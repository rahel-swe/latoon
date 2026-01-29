import { cn } from '@latoon/ui/lib/utils';
import {
  BadgeAlert,
  BadgeCheck,
  BadgeHelp,
  type LucideIcon,
} from 'lucide-react';
import type { PostStatus } from '@contracts/shared/types/post-types';
import { Badge } from '@latoon/ui/components/badge';

const STATUS_BADGE_CONFIG: Record<
  Exclude<PostStatus, undefined>,
  {
    icon: LucideIcon;
    baseClass: string;
    overlayClass: string;
  }
> = {
  resolved: {
    icon: BadgeCheck,
    baseClass: 'bg-resolved/70 text-resolved-foreground',
    overlayClass: 'bg-resolved text-resolved-foreground',
  },
  active: {
    icon: BadgeHelp,
    baseClass: 'bg-active/70 text-active-foreground',
    overlayClass: 'bg-active text-active-foreground',
  },
  open: {
    icon: BadgeAlert,
    baseClass: 'bg-open/70 text-open-foreground',
    overlayClass: 'bg-open text-open-foreground',
  },
};

const PostStatusBadge = ({
  status,
  isImage,
}: {
  status: PostStatus;
  isImage: boolean;
}) => {
  if (!status) return;

  const config = STATUS_BADGE_CONFIG[status];
  if (!config) return null;

  const { icon: Icon, baseClass, overlayClass } = config;
  const targetClassName = isImage ? baseClass : overlayClass;

  return (
    <Badge
      className={cn(
        targetClassName + ' -rotate-45 ',
        isImage
          ? 'absolute bottom-6 right-2 backdrop-blur-xs'
          : ' mt-2 ml-auto',
      )}
    >
      <Icon className="h-4 w-4 mr-1" />
      {status}
    </Badge>
  );
};
export default PostStatusBadge;
