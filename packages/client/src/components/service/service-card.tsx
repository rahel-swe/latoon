import type { Service } from "@contracts/shared/types/service-type";
import { Badge } from "@latoon/ui/components/badge";
import { Button } from "@latoon/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
} from "@latoon/ui/components/card";
import {
  ArrowRight,
  Clock,
  Globe,
  Globe2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import ServiceCardHeader from "./service-card-header";
import SocialLinks from "./social-links";

const ServiceCard = ({ service }: { service: Service }) => {
  const { address, category, location, availability, contact, coverageArea, description } = service;
  return (
    <Card className="shrink-0">
      <ServiceCardHeader service={service} />

      <CardContent className="space-y-3 text-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            {address && <span>{address}</span>}
          </div>
          {contact.phone && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4" />
              <span>{contact.phone}</span>
            </div>
          )}
          {contact.email && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4" />
              <span>{contact.email}</span>
            </div>
          )}
          {contact.website && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Globe className="w-4 h-4" />
              <a
                href={contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {contact.website}
              </a>
            </div>
          )}
        </div>

        {contact.social && <SocialLinks social={contact.social} />}

        {description && (
          <CardDescription className="line-clamp-2 text-muted-foreground">
            {description}
          </CardDescription>
        )}
      </CardContent>

      <CardFooter className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 text-xs text-muted-foreground w-full">
          {availability && (
            <Badge variant="outline" className="flex items-center gap-1 w-fit">
              <Clock className="w-4 h-4 text-muted-foreground" />
              {availability}
            </Badge>
          )}
          {coverageArea && (
            <Badge variant="outline" className="flex items-center gap-1 w-fit">
              <Globe2 className="w-4 h-4 text-muted-foreground" />
              {coverageArea}
            </Badge>
          )}
        </div>
        <Button
          variant="secondary"
          className="w-full"
        >
          View Details
          <ArrowRight />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ServiceCard;
