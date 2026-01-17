import type { Directory } from 'shared';
import { Button } from '../ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../ui/card';
import { MapPin, Phone, Building2, ArrowRight } from 'lucide-react';

const DirectoryCard = ({ org }: { org: Directory }) => {
  return (
    <Card className="p-4 border rounded-xl hover:shadow-sm hover:scale-102 transition ">
      <CardHeader className="flex items-center gap-2">
        <Building2 className="w-5 h-5 text-blue-400" />
        <div>
          <CardTitle className="text-lg font-semibold">{org.name}</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            {org.category}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-2 mt-2">
        <div className="flex items-center gap-2  text-muted-foreground">
          <MapPin className="w-4 h-4 text-green-400" />
          <span>{org.address}</span>
        </div>
        <div className="flex items-center gap-2  text-muted-foreground text-sm">
          <Phone className="w-4 h-4 text-purple-400" />
          <span>{org.contact}</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          variant="secondary"
          className="flex items-center gap-2 rounded-sm"
        >
          View Details
          <ArrowRight />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DirectoryCard;
