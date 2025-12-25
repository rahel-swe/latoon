import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { CardHeader } from '../ui/card';
import PostDropdown from './post-dropdown';
import type { PostType } from './post-card';

interface PostHeaderProps {
  userName: string;
  timestamp: string;
  isFound: boolean;
  userAvatar?: string;
  type: PostType;
}

const PostHeader = ({
  userName,
  timestamp,
  isFound,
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
        <Badge
          className={`${
            isFound
              ? 'bg-found text-found-foreground'
              : 'bg-lost text-lost-foreground'
          }`}
        >
          {type}
        </Badge>

        <PostDropdown />
      </div>
    </CardHeader>
  );
};

export default PostHeader;
