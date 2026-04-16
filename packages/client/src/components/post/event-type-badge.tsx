import { Badge } from '@latoon/ui/components/badge';
import type { EventType } from '@contracts/shared/types/post-type';
import { EVENT_TYPE_BY_KEY } from '@/src/constants/event-types-options';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';

const EventTypeBadge = ({ eventType }: { eventType?: EventType }) => {
   const tEventType = useTranslations('Feed.eventTypes');

   if (!eventType) return null;

   const typeItem = EVENT_TYPE_BY_KEY[eventType];

   return (
      <Badge
         className={cn(
            typeItem?.bgColor ?? 'bg-gray-200',
            'text-black/70 dark:text-black/90'
         )}
      >
         #{tEventType(`${typeItem.key}.label`)}
      </Badge>
   );
};

export default EventTypeBadge;
