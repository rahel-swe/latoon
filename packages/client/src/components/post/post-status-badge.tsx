import { cn } from '@latoon/ui/lib/utils';
import {
   BadgeAlert,
   BadgeCheck,
   BadgeHelp,
   type LucideIcon,
} from 'lucide-react';
import type { EventStatus } from '@contracts/shared/types/post-type';
import { Badge } from '@latoon/ui/components/badge';
import { useTranslations } from 'next-intl';

const STATUS_BADGE_CONFIG: Record<
   Exclude<EventStatus, undefined>,
   {
      icon: LucideIcon;
      baseClass: string;
      overlayClass: string;
   }
> = {
   resolved: {
      icon: BadgeCheck,
      baseClass: 'bg-emerald-300/30',
      overlayClass: 'bg-emerald-300',
   },
   active: {
      icon: BadgeHelp,
      baseClass: 'bg-blue-300/50',
      overlayClass: 'bg-blue-300',
   },
   archived: {
      icon: BadgeAlert,
      baseClass: 'bg-gray-500/70',
      overlayClass: 'bg-gray-500',
   },
};

const PostStatusBadge = ({
   status,
   hasMedia,
}: {
   status?: EventStatus;
   hasMedia: boolean;
}) => {
   const tCommon = useTranslations('Common');

   if (!status) return null;

   const config = STATUS_BADGE_CONFIG[status];

   if (!config) return null;

   const { icon: Icon, baseClass, overlayClass } = config;
   const targetClassName = hasMedia ? baseClass : overlayClass;

   return (
      <div
         className={cn(
            hasMedia ? 'absolute bottom-5 inset-e-10' : ' mt-2 ms-auto',
            'flex items-center gap-1 capitalizes pt-2'
         )}
      >
         <Badge
            className={cn(
               hasMedia && 'backdrop-blur-sm',
               targetClassName,
               'text-black/90 dark:text-black/90'
            )}
         >
            <Icon className="" />
            {status === 'active' && tCommon('active')}
            {status === 'resolved' && tCommon('resolved')}
         </Badge>
         {/* <Badge
        variant={'secondary'}
        className={cn(
          isImage &&
            'backdrop-blur-3xl bg-secondary/70 dark:text-secondary-foreground/80  border border-border',
        )}
      >
        {status === 'active' ? 'for 7h' : '7h ago'}
      </Badge> */}
      </div>
   );
};
export default PostStatusBadge;
