import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Post, PostStatus } from 'shared';
import { CardHeader } from '../ui/card';
import PostMenuDropdown from './post-menu-dropdown';
import PostTypeBadge from './post-type-badge';

interface PostHeaderProps {
  post: Post;
  nextStatus: PostStatus;
  showStatus: boolean;
}

const PostHeader = ({ post, showStatus, nextStatus }: PostHeaderProps) => {
  const { author, type, createdAt } = post;

  return (
    <CardHeader className="flex flex-row items-center justify-between">
      <div className="flex items-center gap-2">
        <Avatar className="ml-4 sm:ml-0 size-10">
          <AvatarImage src={author.image} alt={author._id} />
          <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">{author.name}</p>
          <p className="text-xs text-muted-foreground">
            {createdAt ? new Date(createdAt).toLocaleString() : ''}
          </p>
        </div>
      </div>

      <div className="flex items-center">
        <PostTypeBadge postType={type} />
        <PostMenuDropdown
          media={post!.media}
          authorId={post.author._id}
          postId={post._id}
          showStatus={showStatus}
          nextStatus={nextStatus}
          postType={type}
        />
      </div>
    </CardHeader>
  );
};

export default PostHeader;
