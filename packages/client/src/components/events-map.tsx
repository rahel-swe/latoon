"use client";

import {
  Map,
  MapControls,
  MapMarker,
  MarkerContent,
} from "@latoon/ui/components/map";
import { useTranslations } from "next-intl";
import { Post } from "@contracts/shared/types/post-types";
import { cn } from "@latoon/ui/lib/utils";
import EventLocationMarker from "./event-location-marker";
import { NavigateOptions } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { Locale } from "next-intl";
import { Coordinates } from "./location-map";

export type Event = Required<Post>;

type EventsMapProps = {
  events: Event[];
  className?: string;
  routerPush: (
    href: string,
    options?:
      | (Partial<NavigateOptions> & {
          locale?: Locale;
        })
      | undefined,
  ) => void;
};

const EventsMap = ({ events, className, routerPush }: EventsMapProps) => {
  const tMap = useTranslations("Map");
  const center: Coordinates = [69.1723, 34.5281];

  return (
    <Map center={center} zoom={4.5} className={cn("min-h-100", className)}>
      <MapControls showFullscreen showZoom />

      {events.map((e) => (
        <MapMarker
          key={e._id}
          longitude={e.location!.longitude}
          latitude={e.location!.latitude}
        >
          <MarkerContent>
            <EventLocationMarker
              onClick={() => {
                routerPush(`/feed/${e._id}`);
              }}
              type={e.type}
            />
          </MarkerContent>
        </MapMarker>
      ))}
    </Map>
  );
};

export default EventsMap;
