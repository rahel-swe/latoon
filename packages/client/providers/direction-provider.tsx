'use client';

import React from 'react';
import {
  DirectionProvider as ShadcnDirectionProvider,
  useDirection,
} from '@latoon/ui/components/direction';

const DirectionProvider = ({ children }: { children: React.ReactNode }) => {
  const direction = useDirection();
  return (
    <ShadcnDirectionProvider direction={direction} dir={direction}>
      {children}
    </ShadcnDirectionProvider>
  );
};

export default DirectionProvider;
