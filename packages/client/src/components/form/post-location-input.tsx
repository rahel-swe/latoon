import { LocateFixed, MapPin, MapPinCheck } from 'lucide-react';
import IconInput from '@/components/form/icon-input';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { usePostDraftStore } from '@/store/post-draft-store';
import { validateGoogleMapsUrl } from '@/helpers/validate-maps-url';

const PostLocationInput = () => {
  const { locationUrl, setLocationUrl, isPostSubmiting } = usePostDraftStore();
  const isValid = locationUrl ? validateGoogleMapsUrl(locationUrl) : false;

  return (
    <div className="flex items-start justify-between gap-2 w-full">
      {/* Input */}
      <div className="w-full">
        <IconInput
          icon={LocateFixed}
          placeholder="Google Maps link"
          value={locationUrl || ''}
          onChange={(e) => setLocationUrl(e.currentTarget.value)}
          aria-invalid={!isValid && !!locationUrl}
          className={cn(
            'text-sm max-w-120 w-full',
            !isValid && locationUrl && 'border-red-400 focus:ring-red-200'
          )}
          iconClassName="text-blue-600 dark:text-blue-400"
          disabled={isPostSubmiting}
        />
        {!isValid && locationUrl && (
          <p className="mt-1 text-[0.7rem] text-red-400">
            Please enter a valid Google Maps link
          </p>
        )}
      </div>

      <Button
        variant="ghost"
        className="font-light ml-auto border transition-all transition-discrete"
        disabled={isPostSubmiting}
      >
        <a
          href={locationUrl || 'https://maps.google.com'}
          target="_blank"
          rel="noopener noreferrer"
          className="flex gap-1"
        >
          <span className="hidden min-[23rem]:block">
            {isValid ? 'Open Location' : 'Open Map'}
          </span>
          {isValid ? (
            <MapPinCheck className="text-blue-500 dark:text-blue-400" />
          ) : (
            <MapPin className="text-blue-500 dark:text-blue-400" />
          )}
        </a>
      </Button>
    </div>
  );
};

export default PostLocationInput;
