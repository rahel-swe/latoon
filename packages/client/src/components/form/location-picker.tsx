'use client';

import { Location } from '@contracts/shared/types/entities-type';
import { Button } from '@latoon/ui/components/button';
import { cn } from '@latoon/ui/lib/utils';
import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ReactNode, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import LocationDialog from '../location-dialog';
import { Coordinates } from '../location-map';
import MapDrawer from '../map-drawer';

type Props = {
   disabled: boolean;
   triggerClassName?: string;
   triggerSize?:
      | 'default'
      | 'icon'
      | 'xs'
      | 'sm'
      | 'lg'
      | 'icon-xs'
      | 'icon-sm'
      | 'icon-lg';
   title?: string;
   locationTrigger?: (props: {
      open: () => void;
      disabled: boolean;
   }) => ReactNode;
};

type LocationFormValues = {
   location?: Location | null;
};

type PickerMode = 'drawer' | 'dialog' | null;

const LocationPicker = ({
   disabled,
   locationTrigger,
   triggerSize,
   title,
   triggerClassName,
}: Props) => {
   const { watch, setValue } = useFormContext<LocationFormValues>();
   const location = watch('location');

   const [mode, setMode] = useState<PickerMode>(null);
   const tMap = useTranslations('Map.description');

   const userCoords: Coordinates | undefined =
      location?.longitude != null && location?.latitude != null
         ? [location.longitude, location.latitude]
         : undefined;

   const openPicker = () => {
      setMode(userCoords ? 'dialog' : 'drawer');
   };

   const handleCoordsChange = ({ lng, lat }: { lng: number; lat: number }) => {
      setValue(
         'location',
         { longitude: lng, latitude: lat },
         {
            shouldValidate: true,
            shouldDirty: true,
         }
      );
   };

   const handleClear = () => {
      setValue('location', null, {
         shouldValidate: true,
         shouldDirty: true,
      });
      setMode(null);
   };

   return (
      <>
         {locationTrigger ? (
            locationTrigger({ disabled, open: openPicker })
         ) : (
            <Button
               variant={userCoords ? 'secondary' : 'outline'}
               size={triggerSize ?? 'icon-sm'}
               disabled={disabled}
               className={cn(
                  userCoords &&
                     'text-purple-400 bg-purple-400/10 hover:bg-purple-400/15',
                  triggerClassName
               )}
               onClick={openPicker}
            >
               <MapPin />
               {title}
            </Button>
         )}

         <LocationDialog
            open={mode === 'dialog'}
            onOpenChange={(open) => setMode(open ? 'dialog' : null)}
            onClear={handleClear}
            onUpdate={() => setTimeout(() => setMode('drawer'), 0)}
         />

         <MapDrawer
            drawerDescription={tMap('formInstruction')}
            draggable={true}
            open={mode === 'drawer'}
            onOpenChange={(open) => setMode(open ? 'drawer' : null)}
            onCoordsChange={handleCoordsChange}
            userCoordinates={userCoords}
         />
      </>
   );
};

export default LocationPicker;
