import { Map } from 'lucide-react';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import MapDrawer from '../map-drawer';
import { EventType } from '@contracts/shared/types/post-type';
import { Location } from '@contracts/shared/types/entities-type';
import { useState } from 'react';
import { Coordinates } from '../location-map';
import { useLocationQuery } from '@/src/hooks/use-location-query';
import { useTranslations } from 'next-intl';

const PostMenuLocationItem = ({
   location,
   postType,
}: {
   location?: Location;
   postType?: EventType;
}) => {
   const [open, setOpen] = useState(false);
   const [coords, setCoords] = useLocationQuery();
   const tMap = useTranslations('Map.description');
   const tPost = useTranslations('Feed.postMenu');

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
            <Map /> {tPost('locationAction')}
         </DropdownMenuItem>
         <MapDrawer
            drawerDescription={tMap('viewDescription')}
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
