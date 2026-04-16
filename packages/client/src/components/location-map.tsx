'use client';

import { EventType } from '@contracts/shared/types/post-type';
import {
   Map,
   MapControls,
   MapMarker,
   MapRoute,
   MarkerContent,
   MarkerPopup,
   MarkerTooltip,
} from '@latoon/ui/components/map';
import { EVENT_TYPE_BY_KEY } from '../constants/event-types-options';
import { useMapRoute } from '../hooks/use-map-route';
import EventLocationMarker from './event-location-marker';
import { useTranslations } from 'next-intl';

export type Coordinates = [longitude: number, latitude: number];

export type LocationMapProps = {
   draggable: boolean;
   type?: EventType;
   eventCoodinates?: Coordinates;
   userCoordinates?: Coordinates;
   onCoordsChange: (coords: { lng: number; lat: number }) => void;
};

const LocationMap = ({
   draggable,
   eventCoodinates,
   userCoordinates,
   type,
   onCoordsChange,
}: LocationMapProps) => {
   const { routeCoords } = useMapRoute(userCoordinates, eventCoodinates);
   const tMap = useTranslations('Map');
   const tPostType = useTranslations('Feed.eventTypes');

   const typeKey = type ? EVENT_TYPE_BY_KEY[type as EventType].key : undefined;

   return (
      <Map
         center={
            userCoordinates ??
            eventCoodinates ?? [67.01679856239866, 34.452628733368456]
         }
         zoom={4.3}
         className="rounded-lg grow overflow-hidden rtl:font-arb ltr:font-eng min-h-80 h-full w-full"
      >
         {routeCoords.length > 0 && <MapRoute coordinates={routeCoords} />}

         <MapControls
            showFullscreen
            showLocate
            showZoom
            showCompass
            onLocate={onCoordsChange}
         />

         {!userCoordinates && !eventCoodinates && (
            <MapMarker
               draggable={draggable}
               onDrag={onCoordsChange}
               longitude={69.1723}
               latitude={34.5281}
            >
               <MarkerContent />
               <MarkerTooltip>{tMap('marker.start.tooltip')}</MarkerTooltip>
               <MarkerPopup>{tMap('marker.start.popup')}</MarkerPopup>
            </MapMarker>
         )}

         {userCoordinates && (
            <MapMarker
               draggable={draggable}
               longitude={userCoordinates[0]}
               latitude={userCoordinates[1]}
               onDrag={onCoordsChange}
            >
               <MarkerContent />
               <MarkerTooltip>{tMap('marker.user.tooltip')}</MarkerTooltip>
               <MarkerPopup>{tMap('marker.user.popup')}</MarkerPopup>
            </MapMarker>
         )}

         {eventCoodinates && (
            <MapMarker
               draggable={draggable}
               longitude={eventCoodinates[0]}
               latitude={eventCoodinates[1]}
            >
               <MarkerContent>
                  {type && <EventLocationMarker type={type} />}
               </MarkerContent>
               <MarkerTooltip>
                  {type
                     ? `${tPostType(`${typeKey as EventType}.label`)} ${tMap('marker.event.tooltip')}`
                     : tMap('marker.event.tooltip')}
               </MarkerTooltip>
               <MarkerPopup>
                  {tMap('marker.event.popup', {
                     type: tPostType(`${typeKey as EventType}.label`),
                  })}
               </MarkerPopup>
            </MapMarker>
         )}
      </Map>
   );
};

export default LocationMap;
