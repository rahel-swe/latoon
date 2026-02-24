import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@latoon/ui/components/avatar';
import type { Post } from '@contracts/shared/types/post-types';
import { CardHeader } from '@latoon/ui/components/card';
import PostMenuDropdown from './post-menu-dropdown';
import PostTypeBadge from './post-type-badge';
import { useLocaleDateFormatter } from '@/src/hooks/use-locale-date-formatter';
import { cn } from '@latoon/ui/lib/utils';
import { useTextLocaleStyle } from '@/src/hooks/use-text-locale-style';

interface PostHeaderProps {
  post: Post;
}

const PostHeader = ({ post }: PostHeaderProps) => {
  const { author, type, createdAt, status, location } = post;
  const { fullDateTime } = useLocaleDateFormatter(createdAt);
  const { dir, localeClassName } = useTextLocaleStyle(author.name);

  return (
    <CardHeader className="flex flex-row items-center justify-between px-2 sm:px-6">
      <div className="flex items-center gap-2">
        <Avatar className="ms-4 sm:ms-2 size-10">
          <AvatarImage src={author.image} alt={author._id} />
          <AvatarFallback dir={dir} className={cn('', localeClassName)}>
            {author.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div>
          <span
            className={cn(localeClassName, 'text-sm font-medium ms-auto')}
            dir={dir}
          >
            {author.name}
          </span>
          <p className="text-xs text-muted-foreground">{fullDateTime}</p>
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
