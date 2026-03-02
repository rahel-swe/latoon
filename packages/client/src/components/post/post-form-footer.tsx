import { Label } from '@latoon/ui/components/label';
import { Switch } from '@latoon/ui/components/switch';
import EmojiPicker from '../emoji-picker';
import LocationInput from '../form/location-input';
import PostTypeSelect from './post-type-select';
import { useLocaleNumberFormatter } from '@/src/hooks/locale/use-locale-number-formatter';
import MediaPicker, { MediaPickerProps } from '../form/media-picker';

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
        <div className="flex items-center space-x-2">
          <Switch id="save-event" />
          <Label htmlFor="save-event">Save as event</Label>
        </div>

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
        <LocationInput isSubmitting={isSubmitting} />
        <PostTypeSelect />
      </div>
    </div>
  );
};

export default PostFormFooter;
