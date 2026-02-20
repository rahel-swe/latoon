'use client';

import { useEffect, useState } from 'react';
import {
  Map,
  MapControls,
  MapMarker,
  MapRoute,
  MarkerContent,
} from '@latoon/ui/components/map';
import { useLocationStore } from '../store/location-store';
import { PostType } from '@contracts/shared/types/post-types';
import LocationMarker from './location-marker';

export type MapContainerProps = {
  draggable: boolean;
  type?: PostType;
  eventLocation?: [number, number];
};

const MapContainer = ({
  draggable = true,
  eventLocation,
  type,
}: MapContainerProps) => {
  const { setLocation, userCoordinates } = useLocationStore();
  const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);

  useEffect(() => {
    async function fetchRoute() {
      if (!userCoordinates || !eventLocation) return;
      try {
        const res = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${userCoordinates[0]},${userCoordinates[1]};${eventLocation[0]},${eventLocation[1]}?overview=full&geometries=geojson`,
        );
        const data = await res.json();
        if (data.routes?.[0]) {
          setRouteCoords(data.routes[0].geometry.coordinates);
        }
      } catch (err) {
        console.error('Route fetch failed', err);
      }
    }
    fetchRoute();
  }, [userCoordinates, eventLocation]);

  return (
    <Map
      center={userCoordinates ?? eventLocation ?? [69.1723, 34.5281]}
      zoom={13}
      className="w-full h-92 rounded-lg md:h-86"
    >
      {routeCoords.length > 0 && <MapRoute coordinates={routeCoords} />}

      <MapControls
        showFullscreen
        showLocate
        showZoom
        showCompass
        onLocate={({ longitude, latitude }) =>
          setLocation([longitude, latitude])
        }
      />

      {!userCoordinates && !eventLocation && (
        <MapMarker
          draggable={draggable}
          onDrag={({ lng, lat }) => setLocation([lng, lat])}
          longitude={69.1723}
          latitude={34.5281}
        >
          <MarkerContent />
        </MapMarker>
      )}

      {userCoordinates && (
        <MapMarker
          draggable={draggable}
          longitude={userCoordinates[0]}
          latitude={userCoordinates[1]}
          onDrag={({ lng, lat }) => setLocation([lng, lat])}
        >
          <MarkerContent />
        </MapMarker>
      )}

      {eventLocation && (
        <MapMarker longitude={eventLocation[0]} latitude={eventLocation[1]}>
          <MarkerContent>
            {type && <LocationMarker type={type} />}
          </MarkerContent>
        </MapMarker>
      )}
    </Map>
  );
};

export default MapContainer;
