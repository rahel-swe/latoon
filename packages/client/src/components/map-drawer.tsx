'use client';

import {
   Drawer,
   DrawerContent,
   DrawerDescription,
   DrawerFooter,
   DrawerHeader,
   DrawerTitle,
} from '@latoon/ui/components/drawer';
import DrawerCloseButton from './drawer-close-button';
import LocationMap, { LocationMapProps } from './location-map';

type MapDrawerProps = {
   drawerDescription: string;
   open: boolean;
   onOpenChange: (open: boolean) => void;
} & LocationMapProps;

const MapDrawer = ({
   drawerDescription,
   draggable,
   eventCoodinates,
   type,
   open,
   onOpenChange,
   onCoordsChange,
   userCoordinates,
}: MapDrawerProps) => {
   return (
      <Drawer open={open} onOpenChange={onOpenChange}>
         <DrawerContent className="flex flex-col items-center h-full border px-4">
            <DrawerHeader className="shrink">
               <DrawerTitle className="hidden">Drawer Title</DrawerTitle>
               <DrawerDescription>{drawerDescription}</DrawerDescription>
            </DrawerHeader>

            <div
               className="h-full w-full"
               onPointerDown={(e) => e.stopPropagation()}
            >
               {open && (
                  <LocationMap
                     draggable={draggable}
                     eventCoodinates={eventCoodinates}
                     type={type}
                     onCoordsChange={onCoordsChange}
                     userCoordinates={userCoordinates}
                  />
               )}
            </div>

            <DrawerFooter className="shrink">
               <DrawerCloseButton />
            </DrawerFooter>
         </DrawerContent>
      </Drawer>
   );
};

export default MapDrawer;
