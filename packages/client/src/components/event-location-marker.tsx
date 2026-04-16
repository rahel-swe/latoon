import { EventType } from '@contracts/shared/types/post-type';
import { cn } from '@latoon/ui/lib/utils';
import { EVENT_TYPE_BY_KEY } from '../constants/event-types-options';

const EventLocationMarker = ({
   type,
   onClick,
}: {
   type: EventType;
   onClick?: () => void;
}) => {
   const { icon: Icon, iconColor: textColor } = EVENT_TYPE_BY_KEY[type];

   return (
      <div
         className="relative flex items-center justify-center"
         onClick={onClick}
      >
         <div
            className={cn(' h-10 w-10 rounded-full absolute bg-background')}
         />
         <div
            className={cn(
               'h-10 w-10 rounded-full animate-[scaleLoop_2s_ease-in-out_infinite] absolute bg-secondary z-10'
            )}
         />

         <Icon className={cn('h-5 w-5 z-50', textColor)} />
      </div>
   );
};

export default EventLocationMarker;
