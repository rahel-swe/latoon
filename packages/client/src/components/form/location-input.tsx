'use client';

import { type PostFormType } from '@contracts/shared/types/post-types';
import { InputGroupButton } from '@latoon/ui/components/input-group';
import 'leaflet/dist/leaflet.css';
import { MapPin } from 'lucide-react';
import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import MapDrawer from '../map-drawer';
import { useLocationStore } from '@/src/store/location-store';

const LocationInput = ({ isSubmiting }: { isSubmiting: boolean }) => {
  const { setValue, register } = useFormContext<PostFormType>();
  const { userCoordinates } = useLocationStore();

  useEffect(() => {
    register('location');
    if (userCoordinates)
      setValue('location', {
        longitude: userCoordinates[0],
        latitude: userCoordinates[1],
      });
  }, [register, setValue, userCoordinates]);

  return (
    <div className="flex flex-wrap justify-center items-center gap-4">
      <MapDrawer
        drawerDiscription="Click or tap on the map to set your location"
        mapDrawerTrigger={
          <InputGroupButton
            variant="outline"
            size="icon-sm"
            disabled={isSubmiting}
          >
            <MapPin />
          </InputGroupButton>
        }
        draggable={true}
      />
    </div>
  );
};

export default LocationInput;
