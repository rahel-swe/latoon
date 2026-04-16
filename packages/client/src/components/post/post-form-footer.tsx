import { useLocaleNumberFormatter } from '@/src/hooks/locale/use-locale-number-formatter';
import EmojiPicker from '../emoji-picker';
import LocationPicker from '../form/location-picker';
import MediaPicker from '../form/media-picker';
import EventSwitch from './event-switch';
import EventTypeSelect from './event-type-select';
import { AppFile } from '@contracts/shared/types/entities-type';

type Props = {
   contentLength: number;
   isEvent: boolean;
   isSubmitting: boolean;
   onMediaChange: (media: AppFile[]) => void;
};

const PostFormFooter = ({
   isSubmitting,
   isEvent,
   onMediaChange,
   contentLength,
}: Props) => {
   const { formatNumber } = useLocaleNumberFormatter();

   return (
      <div className="flex flex-col space-y-3 border-t pt-3 mx-auto w-full bg-background">
         <div className="flex items-center px-3">
            <EventSwitch disabled={isSubmitting} />
            <span className="ms-auto me-2 text-xs">
               <span>{formatNumber(contentLength)}</span>/{formatNumber(1500)}
            </span>
         </div>

         <div className="flex gap-2 p-2 mb-1 pt-3 border-t">
            <EmojiPicker isSubmitting={isSubmitting} />
            <MediaPicker
               disabled={isSubmitting}
               onMediaChange={onMediaChange}
            />
            <LocationPicker disabled={isSubmitting} />
            {isEvent && <EventTypeSelect />}
         </div>
      </div>
   );
};

export default PostFormFooter;
