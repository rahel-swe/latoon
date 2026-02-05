'use client';

import 'leaflet/dist/leaflet.css';
import { Crosshair, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { type PostFormType } from '@contracts/shared/types/post-types';
import MapDrawer from '../map/map-drawer';
import { Button } from '@latoon/ui/components/button';
import { Spinner } from '@latoon/ui/components/spinner';

const LocationInput = ({ isPostSubmiting }: { isPostSubmiting: boolean }) => {
  const { setValue, register } = useFormContext<PostFormType>();
  const [locationLoading, setLocationLoading] = useState(false);

  const [markerPos, setMarkerPos] = useState({
    latitude: 34.5553, // Default is kabul
    longitude: 69.2075,
  });

  useEffect(() => {
    register('location');
  }, [register]);

  const handleUseCurrentLocation = () => {
    setLocationLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;

          setValue('location', { latitude, longitude });
          setMarkerPos({ latitude, longitude });
          setLocationLoading(false);
        },
        (err) => {
          console.error('Error getting location:', err);
          setLocationLoading(false);
        },
      );
    }
  };

  return (
    <div className="flex flex-wrap justify-center items-center gap-4 mx-auto">
      <MapDrawer
        markerPos={markerPos}
        onPositionChange={(position) => {
          setMarkerPos(position);
          setValue('location', position);
        }}
        drawerDiscription="Click or tap on the map to set your location"
        mapDrawerTrigger={
          <Button variant="outline" size="icon-lg" disabled={isPostSubmiting}>
            <MapPin className="text-indigo-300" />
          </Button>
        }
        footerNode={
          <Button
            size={'sm'}
            onClick={handleUseCurrentLocation}
            disabled={isPostSubmiting}
            className="mx-auto font-normal w-min text-xs"
          >
            {locationLoading ? (
              <Spinner strokeWidth={3.5} />
            ) : (
              <Crosshair className="text-indigo-300" />
            )}
            My Location
          </Button>
        }
      />
    </div>
  );
};

export default LocationInput;
