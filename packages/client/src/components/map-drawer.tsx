'use client';

import { Button } from '@latoon/ui/components/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@latoon/ui/components/drawer';
import { useState, type ReactNode } from 'react';
import 'leaflet/dist/leaflet.css';
import MapContainer, { MapContainerProps } from './map-container';

type MapDrawerProps = {
  mapDrawerTrigger: ReactNode;
  drawerDiscription: string;
} & MapContainerProps;

const MapDrawer = ({
  mapDrawerTrigger,
  drawerDiscription,
  draggable,
  eventLocation,
  type,
}: MapDrawerProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{mapDrawerTrigger}</DrawerTrigger>
      <DrawerContent className="flex flex-col items-center">
        <div className="w-full  max-w-md px-4 md:max-w-4xl">
          <DrawerHeader>
            <DrawerTitle className="hidden">Drawer Title</DrawerTitle>
            <DrawerDescription>{drawerDiscription}</DrawerDescription>
          </DrawerHeader>
          {open && (
            <MapContainer
              draggable={draggable}
              eventLocation={eventLocation}
              type={type}
            />
          )}
          <DrawerFooter>
            <DrawerClose asChild>
              <Button
                variant="outline"
                className=" mx-auto font-normal max-w-52 w-full"
              >
                Close
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default MapDrawer;
