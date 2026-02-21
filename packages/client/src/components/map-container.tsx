'use client';

import { PostType } from '@contracts/shared/types/post-types';
import {
  Map,
  MapControls,
  MapMarker,
  MapRoute,
  MarkerContent,
  MarkerPopup,
  MarkerTooltip,
} from '@latoon/ui/components/map';
import { POST_TYPE_BY_KEY } from '../constants/post-types-items';
import { useMapRoute } from '../hooks/use-map-route';
import LocationMarker from './location-marker';
import { useLocationQuery } from '../hooks/use-location-query';

export type Coordinates = [longitude: number, latitude: number];

export type MapContainerProps = {
  draggable: boolean;
  type?: PostType;
  eventCoodinates?: Coordinates;
};

const MapContainer = ({
  draggable = true,
  eventCoodinates,
  type,
}: MapContainerProps) => {
  const [coords, setCoords] = useLocationQuery();
  const userCoordinates: Coordinates | undefined =
    coords.longitude && coords.latitude
      ? [coords.longitude, coords.latitude]
      : undefined;
  const { routeCoords } = useMapRoute(userCoordinates, eventCoodinates);

  const label = type ? POST_TYPE_BY_KEY[type as PostType].label : undefined;

  return (
    <Map
      center={userCoordinates ?? eventCoodinates ?? [69.1723, 34.5281]}
      zoom={13}
      className="rounded-lg grow overflow-hidden"
    >
      {routeCoords.length > 0 && <MapRoute coordinates={routeCoords} />}

      <MapControls
        showFullscreen
        showLocate
        showZoom
        showCompass
        onLocate={({ longitude, latitude }) =>
          setCoords({ longitude, latitude })
        }
      />

      {!userCoordinates && !eventCoodinates && (
        <MapMarker
          draggable={draggable}
          onDrag={({ lng, lat }) =>
            setCoords({ longitude: lng, latitude: lat })
          }
          longitude={69.1723}
          latitude={34.5281}
        >
          <MarkerContent />
          <MarkerTooltip>Set your starting point</MarkerTooltip>
          <MarkerPopup>
            Drag this marker to set where your journey begins.
          </MarkerPopup>
        </MapMarker>
      )}

      {userCoordinates && (
        <MapMarker
          draggable={draggable}
          longitude={userCoordinates[0]}
          latitude={userCoordinates[1]}
          onDrag={({ lng, lat }) =>
            setCoords({ longitude: lng, latitude: lat })
          }
        >
          <MarkerContent />
          <MarkerTooltip>You are here</MarkerTooltip>
          <MarkerPopup>This marker shows your detected position.</MarkerPopup>
        </MapMarker>
      )}

      {eventCoodinates && (
        <MapMarker longitude={eventCoodinates[0]} latitude={eventCoodinates[1]}>
          <MarkerContent>
            {type && <LocationMarker type={type} />}
          </MarkerContent>
          <MarkerTooltip>
            {type ? `${label} location` : 'Event location'}
          </MarkerTooltip>
          <MarkerPopup>
            This is the destination for your route. Click for details or
            directions.
          </MarkerPopup>
        </MapMarker>
      )}
    </Map>
  );
};

export default MapContainer;
