import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@latoon/ui/components/avatar';
import type { Post } from '@contracts/shared/types/post-types';
import { CardHeader } from '@latoon/ui/components/card';
import PostMenuDropdown from './post-menu-dropdown';
import PostTypeBadge from './post-type-badge';

interface PostHeaderProps {
  post: Post;
}

const PostHeader = ({ post }: PostHeaderProps) => {
  const { author, type, createdAt, status, location } = post;

  return (
    <CardHeader className="flex flex-row items-center justify-between px-2 sm:px-6">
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
          postType={type}
          currentStatus={status}
          location={location}
        />
      </div>
    </CardHeader>
  );
};

export default PostHeader;
