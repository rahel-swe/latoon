'use client';

import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import { MapPin } from 'lucide-react';

import type {
  Location,
  PostFormType,
} from '@contracts/shared/types/post-types';
import { InputGroupButton } from '@latoon/ui/components/input-group';
import MapDrawer from '../map-drawer';
import { useLocationQuery } from '@/src/hooks/use-location-query';

type Props = {
  isSubmitting: boolean;
};

const LocationInput = ({ isSubmitting }: Props) => {
  const { register, setValue, getValues } = useFormContext<PostFormType>();
  const [coords, setCoords] = useLocationQuery();

  // register once
  useEffect(() => {
    register('location');
  }, [register]);

  useEffect(() => {
    const location = getValues('location');

    if (!location) return;

    setCoords({ longitude: location.longitude, latitude: location.latitude });
  }, [getValues, setCoords]);

  // sync store -> form when coords change
  useEffect(() => {
    if (!coords) return;

    setValue(
      'location',
      {
        longitude: coords.longitude as number,
        latitude: coords.latitude as number,
      },
      { shouldDirty: true },
    );
  }, [coords, setValue]);

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <MapDrawer
        drawerDiscription="Click or tap on the map to set your location"
        draggable
        mapDrawerTrigger={
          <InputGroupButton
            variant="outline"
            size="icon-sm"
            disabled={isSubmitting}
          >
            <MapPin />
          </InputGroupButton>
        }
      />
    </div>
  );
};

export default LocationInput;
