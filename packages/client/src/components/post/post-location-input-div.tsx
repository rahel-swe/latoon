import { useState } from 'react';
import PostLocationInput from '../form/post-location-input';
import { Button } from '../ui/button';
import { MapPin, MapPinCheck } from 'lucide-react';

const PostLocationInputDiv = ({ locationUrl }: { locationUrl: string }) => {
  const [isLocationValid, setIsLocationValid] = useState(false);

  return (
    <div className="flex items-start justify-between gap-2 w-full">
      <PostLocationInput isLocationValid={(val) => setIsLocationValid(val)} />

      <Button
        variant="ghost"
        className="font-light  ml-auto border transition-all transition-discrete"
        asChild
      >
        <a
          href={locationUrl || 'https://maps.google.com'}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="hidden opacity-0  sm:block sm:opacity-100">
            {isLocationValid ? 'Open Location' : 'Open Map'}
          </span>
          {isLocationValid ? (
            <MapPinCheck className="text-blue-500 dark:text-blue-400" />
          ) : (
            <MapPin className="text-blue-500 dark:text-blue-400" />
          )}
        </a>
      </Button>
    </div>
  );
};

export default PostLocationInputDiv;
