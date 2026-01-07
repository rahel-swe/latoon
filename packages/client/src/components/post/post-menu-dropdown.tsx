import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { authClient } from '@/lib/auth-client';
import { Flag, MoreVertical, Pencil } from 'lucide-react';
import type { AppFile, PostStatus, PostType } from 'shared';
import PostMenuDeleteItem from './post-menu-delete-item';
import PostMenuMarkItem from './post-menu-mark-item';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

type PostDropdownMenuProps = {
  media: AppFile[];
  authorId: string;
  postId: string;
  nextStatus?: PostStatus;
  showStatus: boolean;
  postType: PostType;
};

const PostMenuDropdown = ({
  authorId,
  postId,
  media,
  nextStatus,
  showStatus,
  postType,
}: PostDropdownMenuProps) => {
  const { data, isPending } = authClient.useSession();

  if (isPending) return;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="mx-2 focus-visible:border-none cursor-pointer">
        <MoreVertical className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="mr-6 sm:mr-12 lg:mr-20">
        {data?.user.id !== authorId && (
          <DropdownMenuItem
            onClick={() => toast.info('This feature is comming soone!')}
          >
            <Flag /> Report
          </DropdownMenuItem>
        )}

        {data?.user.id === authorId && (
          <div>
            {showStatus && (
              <PostMenuMarkItem postId={postId} nextStatus={nextStatus} />
            )}
            <Link to={`/post/edit/${postType}/${postId}`}>
              <DropdownMenuItem
                onClick={() => toast.info('This feature is comming soone!')}
              >
                <Pencil />
                Edit
              </DropdownMenuItem>
            </Link>
            <PostMenuDeleteItem postId={postId} media={media} />
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PostMenuDropdown;
