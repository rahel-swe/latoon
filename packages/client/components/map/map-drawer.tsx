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
import { useEffect, useRef, useState, type ReactNode } from 'react';
import 'leaflet/dist/leaflet.css';
import type { PositionChangeFuncType } from './map-container';
import dynamic from 'next/dynamic';

type MapDrawerProps = {
  markerPos: { latitude: number; longitude: number };
  onPositionChange?: PositionChangeFuncType;
  mapDrawerTrigger: ReactNode;
  drawerDiscription: string;
  footerNode?: ReactNode;
};

const MapContainer = dynamic(() => import('./map-container'), { ssr: false });

const MapDrawer = ({
  markerPos,
  onPositionChange,
  mapDrawerTrigger,
  drawerDiscription,
  footerNode,
}: MapDrawerProps) => {
  const [open, setOpen] = useState(false);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (open && mapRef.current) {
      const timer = setTimeout(() => {
        mapRef.current?.invalidateSize();
        mapRef.current?.setView([markerPos.latitude, markerPos.longitude], 13, {
          animate: true,
        });
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [open, markerPos]);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{mapDrawerTrigger}</DrawerTrigger>
      <DrawerContent className="flex flex-col items-center">
        <div className="w-full  max-w-md px-4 md:max-w-4xl">
          <DrawerHeader>
            <DrawerTitle className="hidden">Drawer Title</DrawerTitle>
            <DrawerDescription>{drawerDiscription}</DrawerDescription>
            {footerNode}
          </DrawerHeader>
          {open && (
            <MapContainer
              mapRef={mapRef}
              markerPos={markerPos}
              onPositionChange={onPositionChange}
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
