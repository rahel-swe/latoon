import { Map } from 'lucide-react';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import type { LocationType } from '@contracts/shared/types/post-types';
import MapDrawer from '../map/map-drawer';

const PostMenuLocationItem = ({ location }: { location?: LocationType }) => {
  if (!location) return null;

  return (
    <MapDrawer
      markerPos={location}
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
