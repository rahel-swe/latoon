import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { CardHeader } from '../ui/card';
import PostDropdown from './post-dropdown';
import PostTypeBadge from './post-type-badge';
import type { Post } from 'shared';

interface PostHeaderProps {
  post: Post;
}

const PostHeader = ({ post }: PostHeaderProps) => {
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
        <PostDropdown type={type} />
      </div>
    </CardHeader>
  );
};

export default PostHeader;
