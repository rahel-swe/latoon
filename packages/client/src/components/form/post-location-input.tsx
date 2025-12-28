import { LocateFixed } from 'lucide-react';
import IconInput from '@/components/form/icon-input';
import { cn } from '@/lib/utils';
import { validateGoogleMapsUrl } from '@/lib/validate-maps-url';
import { usePostDraftStore } from '@/store/post-draft-store';

const PostLocationInput = ({
  isLocationValid,
}: {
  isLocationValid: (val: boolean) => void;
}) => {
  const { locationUrl, setLocationUrl } = usePostDraftStore();
  const isValid = locationUrl ? validateGoogleMapsUrl(locationUrl) : false;

  isLocationValid(isValid);

  return (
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
      />
      {!isValid && locationUrl && (
        <p className="mt-1 text-[0.7rem] text-red-400">
          Please enter a valid Google Maps link
        </p>
      )}
    </div>
  );
};

export default PostLocationInput;
