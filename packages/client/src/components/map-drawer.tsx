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
  eventCoodinates: eventLocation,
  type,
}: MapDrawerProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{mapDrawerTrigger}</DrawerTrigger>
      <DrawerContent className="flex flex-col items-center h-full border px-4">
        <DrawerHeader className="shrink">
          <DrawerTitle className="hidden">Drawer Title</DrawerTitle>
          <DrawerDescription>{drawerDiscription}</DrawerDescription>
        </DrawerHeader>
        <div
          className="h-full w-full"
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          {open && (
            <MapContainer
              draggable={draggable}
              eventCoodinates={eventLocation}
              type={type}
            />
          )}
        </div>
        <DrawerFooter className="shrink">
          <DrawerClose asChild>
            <Button
              variant="outline"
              className=" mx-auto font-normal max-w-52 w-full"
            >
              Close
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default MapDrawer;
