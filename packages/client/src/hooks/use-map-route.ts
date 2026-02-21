import { useEffect, useState } from 'react';
import { Coordinates } from '../components/map-container';

export const useMapRoute = (
  eventCoordinates: Coordinates | undefined,
  userCoordinates: Coordinates | undefined,
) => {
  const [routeCoords, setRouteCoords] = useState<Coordinates[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRoute() {
      if (!userCoordinates || !eventCoordinates) return;

      try {
        const res = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${userCoordinates[0]},${userCoordinates[1]};${eventCoordinates[0]},${eventCoordinates[1]}?overview=full&geometries=geojson`,
          {
            signal: controller.signal,
          },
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

    return () => controller.abort();
  }, [userCoordinates, eventCoordinates]);

  return { routeCoords };
};
