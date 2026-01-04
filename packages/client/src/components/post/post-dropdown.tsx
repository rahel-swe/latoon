import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { POST_TYPE_CONFIG } from '@/config/post-type-config';
import { Check, Flag, MoreVertical, Pencil, Trash } from 'lucide-react';
import type { PostType } from 'shared';
import { Button } from '../ui/button';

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
