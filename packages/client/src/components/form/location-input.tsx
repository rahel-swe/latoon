'use client';

import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { MapPin } from 'lucide-react';

import type { PostFormType } from '@contracts/shared/types/post-types';
import { InputGroupButton } from '@latoon/ui/components/input-group';
import MapDrawer from '../map-drawer';
import { cn } from '@latoon/ui/lib/utils';
import LocationDialog from '../location-dialog';
import { Coordinates } from '../map-container';

type Props = {
  isSubmitting: boolean;
};

const LocationInput = ({ isSubmitting }: Props) => {
  const { control, watch } = useFormContext<PostFormType>();
  const [openDrawer, setOpenDrawer] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const location = watch('location');

  return (
    <Controller
      control={control}
      name="location"
      render={({ field: { onChange, value } }) => {
        const userCoords: Coordinates | undefined =
          location?.longitude && location.latitude
            ? [location.longitude, location.latitude]
            : undefined;

        return (
          <>
            <InputGroupButton
              variant={userCoords ? 'secondary' : 'outline'}
              size="icon-sm"
              disabled={isSubmitting}
              className={cn(
                userCoords &&
                  'text-purple-500 hover:text-purple-500 bg-purple-500/7 border border-border',
              )}
              onClick={() =>
                userCoords ? setOpenDialog(true) : setOpenDrawer(true)
              }
            >
              <MapPin />
            </InputGroupButton>
            <LocationDialog
              open={openDialog}
              onOpenChange={setOpenDialog}
              onClear={() => {
                const cleared = {
                  longitude: null,
                  latitude: null,
                };
                onChange(cleared);
              }}
              onUpdate={() => setOpenDrawer(true)}
            />
            <MapDrawer
              drawerDescription="Click or tap on the map to set your location"
              draggable={true}
              onOpenChange={setOpenDrawer}
              open={openDrawer}
              onCoordsChange={({ lng, lat }) =>
                onChange({ longitude: lng, latitude: lat })
              }
              userCoordinates={
                value?.longitude && value?.latitude
                  ? [value.longitude, value.latitude]
                  : undefined
              }
            />
          </>
        );
      }}
    />
  );
};

export default LocationInput;
