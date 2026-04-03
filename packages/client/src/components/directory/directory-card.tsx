import type {
  Directory,
  DirectoryCategoryType,
} from "@contracts/shared/types/directory-type";
import { Button } from "@latoon/ui/components/button";
import { Badge } from "@latoon/ui/components/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@latoon/ui/components/card";
import {
  MapPin,
  Phone,
  Building2,
  School,
  Shield,
  Flame,
  HeartPulse,
  Landmark,
  BookOpen,
  Bus,
  Zap,
  PhoneCall,
  ArrowRight,
  Globe,
  Mail,
  CheckCircle,
  AlertCircle,
  Clock,
  Globe2,
} from "lucide-react";
import SocialLinks from "./social-links";

const directoryCategoryConfig: Record<
  DirectoryCategoryType,
  { icon: React.ElementType; color: string }
> = {
  school: { icon: School, color: "text-yellow-500" },
  university: { icon: School, color: "text-yellow-600" },
  "police-office": { icon: Shield, color: "text-blue-500" },
  "fire-department": { icon: Flame, color: "text-red-500" },
  hospital: { icon: HeartPulse, color: "text-green-500" },
  "government-office": { icon: Landmark, color: "text-indigo-500" },
  library: { icon: BookOpen, color: "text-purple-500" },
  transportation: { icon: Bus, color: "text-orange-500" },
  "utility-service": { icon: Zap, color: "text-teal-500" },
  "emergency-hotline": { icon: PhoneCall, color: "text-pink-500" },
  other: { icon: Building2, color: "text-gray-400" },
};

const DirectoryCard = ({ org }: { org: Directory }) => {
  const { icon: Icon, color } =
    directoryCategoryConfig[org.category] ?? directoryCategoryConfig["other"];

  const StatusIcon =
    org.verificationStatus === "verified" ? CheckCircle : AlertCircle;

  const statusColor =
    org.verificationStatus === "verified"
      ? "text-green-400"
      : org.verificationStatus === "pending"
        ? "text-yellow-400"
        : "text-red-500";

  return (
    <Card className="group border shadow-none rounded-xl hover:shadow-md transition-all shrink-0">
      <CardHeader className="flex items-start gap-3 px-4">
        <div className="rounded-md p-2 bg-muted">
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <div className="flex flex-col gap-1 items-start">
          <CardTitle className="text-base font-semibold">{org.name}</CardTitle>
          <Badge variant="secondary" className="capitalize">
            {org.category.replace("-", " ")}
          </Badge>
        </div>
        <div className="ml-auto flex items-center gap-1 text-xs">
          <Badge variant="outline" className={`${statusColor} capitalize`}>
            <StatusIcon />
            {org.verificationStatus}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 text-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{org.address}</span>
          </div>
          {org.contact.phone && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4" />
              <span>{org.contact.phone}</span>
            </div>
          )}
          {org.contact.email && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4" />
              <span>{org.contact.email}</span>
            </div>
          )}
          {org.contact.website && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Globe className="w-4 h-4" />
              <a
                href={org.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {org.contact.website}
              </a>
            </div>
          )}
        </div>

        {org.contact.social && <SocialLinks social={org.contact.social} />}

        {org.description && (
          <CardDescription className="line-clamp-2 text-muted-foreground">
            {org.description}
          </CardDescription>
        )}
      </CardContent>

      <CardFooter className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 text-xs text-muted-foreground w-full">
          {org.availability && (
            <Badge variant="outline" className="flex items-center gap-1 w-fit">
              <Clock className="w-4 h-4 text-muted-foreground" />
              {org.availability}
            </Badge>
          )}
          {org.coverageArea && (
            <Badge variant="outline" className="flex items-center gap-1 w-fit">
              <Globe2 className="w-4 h-4 text-muted-foreground" />
              {org.coverageArea}
            </Badge>
          )}
        </div>
        <Button
          variant="secondary"
          className="w-full flex items-center justify-center gap-2 rounded-md"
        >
          View Details
          <ArrowRight />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DirectoryCard;
