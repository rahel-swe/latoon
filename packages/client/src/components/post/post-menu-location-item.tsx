import { Map } from 'lucide-react';
import { DropdownMenuItem } from '../ui/dropdown-menu';
import type { LocationType } from 'shared';
import MapDrawer from '../map/map-drawer';

const PostMenuLocationItem = ({ location }: { location?: LocationType }) => {
  if (!location) return null;

  return (
    <MapDrawer
      markerPos={location}
      onPositionChange={(pos) => {
        console.log(pos);
      }}
      drawerDiscription="Explore the exact location on the map"
      mapDrawerTrigger={
        <DropdownMenuItem
          aria-label="View location"
          onSelect={(e) => e.preventDefault()}
        >
          <Map /> Open Location
        </DropdownMenuItem>
      }
    />
  );
};

export default PostMenuLocationItem;
