'use client';

import { Location } from '@contracts/shared/types/entities-type';
import { InputGroupButton } from '@latoon/ui/components/input-group';
import { cn } from '@latoon/ui/lib/utils';
import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ReactNode, useState } from 'react';
import { useController, useFormContext } from 'react-hook-form';
import LocationDialog from '../location-dialog';
import { Coordinates } from '../location-map';
import MapDrawer from '../map-drawer';

type Props = {
  disabled: boolean;
  triggerClassName?: string;
  locationTrigger?: (props: {
    open: () => void;
    disabled: boolean;
  }) => ReactNode;
};

type LocationFormValues = {
  location?: Location;
};

type PickerMode = 'drawer' | 'dialog' | null;

const LocationPicker = ({
  disabled,
  locationTrigger,
  triggerClassName,
}: Props) => {
  const { control } = useFormContext<LocationFormValues>();
  const { field } = useController({
    control,
    name: 'location',
  });

  const [mode, setMode] = useState<PickerMode>(null);
  const tMap = useTranslations('Map.description');

  const location = field.value;

  const userCoords: Coordinates | undefined =
    location?.longitude != null && location?.latitude != null
      ? [location.longitude, location.latitude]
      : undefined;

  const openPicker = () => setMode(userCoords ? 'dialog' : 'drawer');

  return (
    <>
      {locationTrigger ? (
        locationTrigger({ disabled, open: openPicker })
      ) : (
        <InputGroupButton
          variant={userCoords ? 'secondary' : 'outline'}
          size='icon-sm'
          disabled={disabled}
          className={cn(
            userCoords &&
              'text-purple-400 bg-purple-400/10 hover:bg-purple-400/15',
            triggerClassName,
          )}
          onClick={openPicker}
        >
          <MapPin />
        </InputGroupButton>
      )}
      <LocationDialog
        open={mode === 'dialog'}
        onOpenChange={(open) => setMode(open ? 'dialog' : null)}
        onClear={() => {
          field.onChange(null);
          setMode(null);
        }}
        onUpdate={() => setMode('drawer')}
      />
      <MapDrawer
        drawerDescription={tMap('formInstruction')}
        draggable={true}
        open={mode === 'drawer'}
        onOpenChange={(open) => setMode(open ? 'drawer' : null)}
        onCoordsChange={({ lng, lat }) => {
          field.onChange({ longitude: lng, latitude: lat });
          setMode(null);
        }}
        userCoordinates={userCoords}
      />
    </>
  );
};

export default LocationPicker;
