import { useLocaleNumberFormatter } from "@/src/hooks/locale/use-locale-number-formatter";
import EmojiPicker from "../emoji-picker";
import LocationPicker from "../form/location-picker";
import MediaPicker, { MediaPickerProps } from "../form/media-picker";
import EventSwitch from "./event-switch";
import EventTypeSelect from "./event-type-select";

type Props = {
  contentLength: number;
} & MediaPickerProps;

const PostFormFooter = ({
  isSubmitting,
  onMediaChange,
  contentLength,
}: Props) => {
  const { formatNumber } = useLocaleNumberFormatter();

  return (
    <div className="flex flex-col space-y-3 border-t pt-3 w-full mx-auto fixed bottom-0 max-w-159.5 bg-background">
      <div className="flex items-center px-3">
        <EventSwitch />
        <span className="ms-auto me-2 text-xs">
          <span>{formatNumber(contentLength)}</span>/{formatNumber(1500)}
        </span>
      </div>

      <div className="flex gap-2 p-2 mb-1 pt-3 border-t">
        <EmojiPicker isSubmitting={isSubmitting} />
        <MediaPicker
          isSubmitting={isSubmitting}
          onMediaChange={onMediaChange}
        />
        <LocationPicker isSubmitting={isSubmitting} />
        <EventTypeSelect />
      </div>
    </div>
  );
};

export default PostFormFooter;
