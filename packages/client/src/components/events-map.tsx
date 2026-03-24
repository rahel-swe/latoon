"use client";

import { Post } from "@contracts/shared/types/post-type";
import {
  Map,
  MapControls,
  MapMarker,
  MarkerContent,
} from "@latoon/ui/components/map";
import { cn } from "@latoon/ui/lib/utils";
import { useTranslations } from "next-intl";
import { useBProgressRouter } from "../hooks/use-bprogress-router";
import EventLocationMarker from "./event-location-marker";
import { Coordinates } from "./location-map";

export type Event = Required<Post>;

type EventsMapProps = {
  events: Event[];
  className?: string;
};

const EventsMap = ({ events, className }: EventsMapProps) => {
  const router = useBProgressRouter();
  const tMap = useTranslations("Map");
  const center: Coordinates = [67.01679856239866, 34.452628733368456];

  return (
    <Map center={center} zoom={4.5} className={cn("min-h-100", className)}>
      <MapControls showFullscreen showZoom className={"h-[calc(100%-3rem)]"} />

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
