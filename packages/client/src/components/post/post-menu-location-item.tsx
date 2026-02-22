import { Map } from 'lucide-react';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import MapDrawer from '../map-drawer';
import { Location, PostType } from '@contracts/shared/types/post-types';
import { useState } from 'react';
import { Coordinates } from '../map-container';
import { useLocationQuery } from '@/src/hooks/use-location-query';

const PostMenuLocationItem = ({
  location,
  postType,
}: {
  location?: Location;
  postType: PostType;
}) => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useLocationQuery();

  if (!location?.longitude || !location?.latitude) return null;

  const eventCoords: Coordinates = [location.longitude, location.latitude];
  const userCoords: Coordinates | undefined =
    coords.longitude && coords.latitude
      ? [coords.longitude, coords.latitude]
      : undefined;

  return (
    <>
      <DropdownMenuItem
        aria-label="View location"
        onSelect={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
      >
        <Map /> Open Location
      </DropdownMenuItem>
      <MapDrawer
        drawerDescription="Explore the exact location on the map"
        draggable={false}
        eventCoodinates={eventCoords}
        type={postType}
        open={open}
        onOpenChange={setOpen}
        userCoordinates={userCoords}
        onCoordsChange={({ lng, lat }) =>
          setCoords({ longitude: lng, latitude: lat })
        }
      />
    </>
  );
};

export default PostMenuLocationItem;
