import { LocateFixed, MapPin } from 'lucide-react';
import { useFormContext } from 'react-hook-form';
import { type PostFormType } from 'shared';
import { Button } from '../ui/button';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import MapDrawer from '../map/map-drawer';
import { Spinner } from '../ui/spinner';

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
    <div className="flex flex-col gap-3">
      <Button
        variant="secondary"
        onClick={handleUseCurrentLocation}
        disabled={isPostSubmiting}
      >
        {locationLoading ? (
          <Spinner className="" strokeWidth={3.5} />
        ) : (
          <LocateFixed />
        )}
        Use My Location
      </Button>

      <MapDrawer
        markerPos={markerPos}
        onPositionChange={(position) => {
          setMarkerPos(position);
          setValue('location', position);
        }}
        drawerDiscription="Set location by clicking or with tap"
        mapDrawerTrigger={
          <Button variant="secondary" disabled={isPostSubmiting}>
            <MapPin /> Add Manually
          </Button>
        }
      />
    </div>
  );
};

export default LocationInput;
