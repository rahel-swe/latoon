import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { MoreVertical, Flag, MapPin, Check, Pencil, Trash } from 'lucide-react';
import { Button } from '../ui/button';
import type { PostType } from 'shared';
import { POST_TYPE_CONFIG } from '@/helpers/post-type-config';

const PostDropdown = ({ type }: { type: PostType }) => {
  const postConfig = POST_TYPE_CONFIG[type as PostType];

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
        {postConfig.location && (
          <DropdownMenuItem>
            <MapPin /> Location
          </DropdownMenuItem>
        )}
        {postConfig.showStatus && (
          <DropdownMenuItem>
            <Check /> Mark Resolved
          </DropdownMenuItem>
        )}
        <DropdownMenuItem>
          <Pencil />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Trash /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PostDropdown;
