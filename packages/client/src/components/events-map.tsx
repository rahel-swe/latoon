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
import { Coordinates } from "./location-map";
import { useRouter as useNextIntlRouter } from "@/src/i18n/navigation";
import { useRouter } from "@bprogress/next/app";

export type Event = Required<Post>;

type EventsMapProps = {
  events: Event[];
  className?: string;
};

const EventsMap = ({ events, className }: EventsMapProps) => {
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });
  const tMap = useTranslations("Map");
  const center: Coordinates = [67.01679856239866, 34.452628733368456];

  return (
    <Map center={center} zoom={4.5} className={cn("min-h-100", className)}>
      <MapControls showFullscreen showZoom className={"mb-12 sm:mb-0"} />

      {events.map((e) => (
        <MapMarker
          key={e._id}
          longitude={e.location!.longitude}
          latitude={e.location!.latitude}
        >
          <MarkerContent>
            <EventLocationMarker
              onClick={() => {
                router.push(`/feed/${e._id}`);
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
