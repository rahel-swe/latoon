'use client';

import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

const ResizeMapOnOpen = () => {
  const map = useMap();

  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 700);
  }, [map]);

  return null;
};

export default ResizeMapOnOpen;
