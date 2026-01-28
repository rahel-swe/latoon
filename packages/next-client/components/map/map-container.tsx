'use client';

import type { RefObject } from 'react';
import { LocationPicker } from './location-picker';
import {
  MapContainer as LeafletMapContainer,
  Marker,
  TileLayer,
} from 'react-leaflet';

export type PositionChangeFuncType = ({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) => void;

type MapContainerProps = {
  markerPos: { latitude: number; longitude: number };
  onPositionChange?: PositionChangeFuncType;
  mapRef: RefObject<L.Map | null>;
};

const MapContainer = ({
  markerPos,
  onPositionChange,
  mapRef,
}: MapContainerProps) => {
  return (
    <LeafletMapContainer
      center={[markerPos.latitude, markerPos.longitude]}
      zoom={13}
      ref={mapRef}
      className="w-full h-92 rounded-sm md:h-100"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[markerPos.latitude, markerPos.longitude]} />
      {onPositionChange && (
        <LocationPicker setMarkerPos={(pos) => onPositionChange(pos)} />
      )}
    </LeafletMapContainer>
  );
};

export default MapContainer;
