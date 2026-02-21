import { Map } from 'lucide-react';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import MapDrawer from '../map-drawer';
import { Location, PostType } from '@contracts/shared/types/post-types';

const PostMenuLocationItem = ({
  location,
  postType,
}: {
  location?: Location;
  postType: PostType;
}) => {
  if (!location) return null;

  return (
    <MapDrawer
      drawerDiscription="Explore the exact location on the map"
      mapDrawerTrigger={
        <DropdownMenuItem
          aria-label="View location"
          onSelect={(e) => e.preventDefault()}
        >
          <Map /> Open Location
        </DropdownMenuItem>
      }
      draggable={false}
      eventCoodinates={[location.longitude, location.latitude]}
      type={postType}
    />
  );
};

export default PostMenuLocationItem;
