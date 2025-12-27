import { BadgeCheck, BadgeHelp, BadgeAlert } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import type { PostStatus } from 'shared';

const STATUS_BADGE_CONFIG = {
  resolved: {
    icon: BadgeCheck,
    className: 'bg-resolved/70 text-resolved-foreground',
  },
  active: {
    icon: BadgeHelp,
    className: 'bg-active/70 text-active-foreground',
  },
  open: {
    icon: BadgeAlert,
    className: 'bg-open/70 text-open-foreground',
  },
};

const PostStatusBadge = ({
  status,
  isImage,
}: {
  status: PostStatus;
  isImage: boolean;
}) => {
  if (!(status in STATUS_BADGE_CONFIG)) return null;

  const { icon: Icon, className } =
    STATUS_BADGE_CONFIG[status as keyof typeof STATUS_BADGE_CONFIG];

  return (
    <Badge
      className={cn(
        className + ' -rotate-45 ',
        isImage ? 'absolute bottom-6 right-2 backdrop-blur-xs' : ' mt-2 ml-auto'
      )}
    >
      <Icon className="h-4 w-4 mr-1" />
      {status}
    </Badge>
  );
};
export default PostStatusBadge;
