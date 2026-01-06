import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { POST_TYPE_CONFIG } from '@/config/post-type-config';
import { authClient } from '@/lib/auth-client';
import { Check, Flag, MoreVertical, Pencil } from 'lucide-react';
import type { AppFile, PostType } from 'shared';
import { Button } from '../ui/button';
import PostMenuDeleteItem from './post-menu-delete-item';

const PostDropdownMenu = ({
  type,
  authorId,
  postId,
  media,
}: {
  media?: AppFile[];
  type: PostType;
  authorId: string;
  postId: string;
}) => {
  const postConfig = POST_TYPE_CONFIG[type as PostType];

  const { data, isPending } = authClient.useSession();

  if (isPending) return;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="mr-6 sm:mr-12 lg:mr-20">
        <DropdownMenuItem>
          <Flag /> Report
        </DropdownMenuItem>

        {data?.user.id === authorId && (
          <div>
            {postConfig.showStatus && (
              <DropdownMenuItem>
                <Check /> Mark Resolved
              </DropdownMenuItem>
            )}
            <DropdownMenuItem>
              <Pencil />
              Edit
            </DropdownMenuItem>
            <PostMenuDeleteItem postId={postId} media={media} />
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PostDropdownMenu;
