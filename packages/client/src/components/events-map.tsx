"use client";

import {
  Map,
  MapControls,
  MapMarker,
  MarkerContent,
} from "@latoon/ui/components/map";
import { useTranslations } from "next-intl";
import { Post } from "@contracts/shared/types/post-types";
import { useState } from "react";
import { useMediaQuery } from "@/src/hooks/use-media-query";
import { cn } from "@latoon/ui/lib/utils";

type EventsMapProps = {
  events?: Post[];
  filters?: { dateRange?: "today" | "yesterday" | "week" };
  className?: string;
};

const EventsMap = ({ events, filters, className }: EventsMapProps) => {
  const tMap = useTranslations("Map");
  const [center, setCenter] = useState<[number, number]>(
    [69.1723, 34.5281], // fallback
  );

  const filteredEvents = events?.filter(
    (e) =>
      e.location && e.location.longitude != null && e.location.latitude != null,
  );

  return (
    <Map
      center={center}
      zoom={4.3}
      className={cn("sm:col-span-2 min-h-100", className)}
    >
      <MapControls showFullscreen showZoom={false} />

      {/* {filteredEvents.map((e) => (
        <MapMarker
          key={e._id}
          longitude={e.location!.longitude}
          latitude={e.location!.latitude}
        >
          <MarkerContent>
            <EventLocationMarker
              onClick={() => {
                setCenter([e.location!.longitude, e.location!.latitude]);
              }}
              type={e.type}
            />
          </MarkerContent>
        </MapMarker>
      ))} */}

      {/* {filteredEvents.map(({ _id, location, type }) => ( */}
      {/* <MapMarker
        //   key={_id}
        longitude={events[0].location?.longitude}
        latitude={events[0].location?.latitude}
        onClick={() =>
          setCenter([
            events[1].location?.longitude,
            events[1].location?.latitude,
          ])
        }
      >
        <EventLocationMarker type={'news'} />
      </MapMarker> */}
      {/* ))} */}
    </Map>
  );
};

export default EventsMap;
