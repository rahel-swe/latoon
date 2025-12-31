import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { CardHeader } from '../ui/card';
import PostDropdown from './post-dropdown';
import PostTypeBadge from './post-type-badge';
import type { PostType } from 'shared';

interface PostHeaderProps {
  userName: string;
  timestamp: string;
  userAvatar?: string;
  type: PostType;
}

const PostHeader = ({
  userName,
  timestamp,
  userAvatar,
  type,
}: PostHeaderProps) => {
  return (
    <CardHeader className="flex flex-row items-center justify-between">
      <div className="flex items-center gap-2">
        <Avatar>
          <AvatarImage src={userAvatar} alt={userName} />
          <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">{userName}</p>
          <p className="text-xs text-muted-foreground">{timestamp}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <PostTypeBadge postType={type} />

        <PostDropdown type={type} />
      </div>
    </CardHeader>
  );
};

export default PostHeader;
