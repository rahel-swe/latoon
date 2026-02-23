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
} from '@latoon/ui/components/drawer';
import MapContainer, { MapContainerProps } from './map-container';
import { useTranslations } from 'next-intl';

type MapDrawerProps = {
  drawerDescription: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
} & MapContainerProps;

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
  const tCommon = useTranslations('Common');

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
            <MapContainer
              draggable={draggable}
              eventCoodinates={eventCoodinates}
              type={type}
              onCoordsChange={onCoordsChange}
              userCoordinates={userCoordinates}
            />
          )}
        </div>

        <DrawerFooter className="shrink">
          <DrawerClose asChild>
            <Button
              variant="outline"
              className="mx-auto font-normal max-w-52 w-full"
            >
              {tCommon('close')}
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default MapDrawer;
