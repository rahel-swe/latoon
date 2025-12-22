import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import {
  MoreVertical,
  Flag,
  MapPin,
  Check,
  Pencil,
  Trash,
  Archive,
} from 'lucide-react';
import { Button } from '../ui/button';

const PostDropdown = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <Flag /> Report
        </DropdownMenuItem>
        <DropdownMenuItem>
          <MapPin /> Location
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Check /> Mark Resolved
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Pencil />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Trash /> Delete
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Archive /> Archive
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PostDropdown;
