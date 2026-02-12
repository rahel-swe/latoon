'use client';

import { useMapEvents } from 'react-leaflet';

export const LocationPicker = ({
  setMarkerPos,
}: {
  setMarkerPos: (pos: { latitude: number; longitude: number }) => void;
}) => {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setMarkerPos({ latitude: lat, longitude: lng });
    },
  });
  return null;
};
