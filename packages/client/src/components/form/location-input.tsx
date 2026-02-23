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
import { useTranslations } from 'next-intl';

type Props = {
  isSubmitting: boolean;
};

const LocationInput = ({ isSubmitting }: Props) => {
  const { control, watch } = useFormContext<PostFormType>();
  const [openDrawer, setOpenDrawer] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const location = watch('location');
  const tMap = useTranslations('Map.description');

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
                  'text-purple-400 bg-purple-400/10 hover:bg-purple-400/15',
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
              drawerDescription={tMap('formInstruction')}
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
