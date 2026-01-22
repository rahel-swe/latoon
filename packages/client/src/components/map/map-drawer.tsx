import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { LocationPicker } from './location-picker';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

type MapDrawerProps = {
  markerPos: { latitude: number; longitude: number };
  onPositionChange?: ({
    latitude,
    longitude,
  }: {
    latitude: number;
    longitude: number;
  }) => void;
  mapDrawerTrigger: ReactNode;
  drawerDiscription: string;
};

const MapDrawer = ({
  markerPos,
  onPositionChange,
  mapDrawerTrigger,
  drawerDiscription,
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
          </DrawerHeader>
          {open && (
            <MapContainer
              ref={mapRef}
              center={[markerPos.latitude, markerPos.longitude]}
              zoom={13}
              className="w-full h-92 rounded-sm md:h-100"
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[markerPos.latitude, markerPos.longitude]} />
              {onPositionChange && (
                <LocationPicker setMarkerPos={(pos) => onPositionChange(pos)} />
              )}
            </MapContainer>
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
