import type { Directory, DirectoryCategoryType } from 'shared';
import { Button } from '../ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../ui/card';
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
} from 'lucide-react';

const categoryConfig: Record<
  DirectoryCategoryType,
  { icon: React.ElementType; color: string }
> = {
  school: { icon: School, color: 'text-yellow-500' },
  university: { icon: School, color: 'text-yellow-600' },
  'police-office': { icon: Shield, color: 'text-blue-500' },
  'fire-department': { icon: Flame, color: 'text-red-500' },
  hospital: { icon: HeartPulse, color: 'text-green-500' },
  'government-office': { icon: Landmark, color: 'text-indigo-500' },
  library: { icon: BookOpen, color: 'text-purple-500' },
  transportation: { icon: Bus, color: 'text-orange-500' },
  'utility-service': { icon: Zap, color: 'text-teal-500' },
  'emergency-hotline': { icon: PhoneCall, color: 'text-pink-500' },
  other: { icon: Building2, color: 'text-gray-400' },
};

const DirectoryCard = ({ org }: { org: Directory }) => {
  const { icon: Icon, color } =
    categoryConfig[org.category] ?? categoryConfig['other'];

  return (
    <Card className="group border rounded-xl hover:shadow-lg transition-transform hover:scale-[1.01]">
      <CardHeader className="flex items-start gap-3">
        <div className="rounded-md p-2">
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <div className="flex flex-col">
          <CardTitle className="text-lg font-semibold">{org.name}</CardTitle>
          <CardDescription>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full text-muted-foreground bg-muted">
              {org.category}
            </span>
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="mt-2 space-y-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span>{org.address}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-muted-foreground" />
          <span>{org.contact.phone}</span>
        </div>
        {org.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">
            {org.description}
          </p>
        )}
      </CardContent>

      <CardFooter>
        <Button
          variant="secondary"
          className="w-full flex items-center justify-center gap-2 rounded-md"
        >
          View Details
          <ArrowRight className="w-4 h-4 text-muted-foreground" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DirectoryCard;
