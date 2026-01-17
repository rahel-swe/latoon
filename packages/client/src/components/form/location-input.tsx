import IconInput from '@/components/form/icon-input';
import { cn } from '@/lib/utils';
import { LocateFixed, MapPin, MapPinCheck } from 'lucide-react';
import { useFormContext } from 'react-hook-form';
import { type PostFormType } from 'shared';
import { Button } from '../ui/button';

const LocationInput = ({ isPostSubmiting }: { isPostSubmiting: boolean }) => {
  const {
    register,
    watch,
    formState: { errors, isValid },
  } = useFormContext<PostFormType>();

  return (
    <div className="flex items-start justify-between gap-2 w-full">
      <div className="w-full">
        <IconInput
          icon={LocateFixed}
          {...register('locationUrl')}
          placeholder="Google Maps link"
          className={cn('text-sm max-w-120 w-full')}
          iconClassName="text-blue-600 dark:text-blue-400"
          disabled={isPostSubmiting}
        />
        {errors.locationUrl && (
          <p className="mt-1 text-[0.7rem] text-red-400">
            {errors.locationUrl.message}
          </p>
        )}
      </div>

      <Button
        variant="ghost"
        className="font-light ml-auto border transition-all transition-discrete"
        disabled={isPostSubmiting}
        aria-label="Open Map"
      >
        <a
          href={(isValid && watch('locationUrl')) || 'https://maps.google.com'}
          target="_blank"
          rel="noopener noreferrer"
          className="flex gap-1"
        >
          <span className="hidden min-[23rem]:block">
            {watch('locationUrl') && isValid ? 'Open Location' : 'Open Map'}
          </span>
          {watch('locationUrl') && isValid ? (
            <MapPinCheck className="text-blue-500 dark:text-blue-400" />
          ) : (
            <MapPin className="text-blue-500 dark:text-blue-400" />
          )}
        </a>
      </Button>
    </div>
  );
};

export default LocationInput;
