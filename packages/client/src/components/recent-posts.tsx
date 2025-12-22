import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MoreVertical } from 'lucide-react';

type PostType = 'Lost' | 'Found';
type PostState = 'Resolved' | 'Open';

interface RecentPost {
  id: string;
  type: PostType;
  state: PostState;
  userName: string;
  userAvatar?: string;
  timestamp: string;
  content: {
    text?: string;
    image?: string;
    video?: string;
  };
}

interface RecentPostsProps {
  posts: RecentPost[];
}

export function RecentPosts({ posts }: RecentPostsProps) {
  return (
    <div className="w-full max-w-sm rounded-md border shadow-sm bg-card hidden lg:block">
      <div className="p-3 font-semibold text-sm">Recent Posts</div>
      <Separator />
      <ul className="divide-y">
        {posts.map((post) => {
          const isFound = post.type === 'Found';
          return (
            <li key={post.id} className="flex items-start gap-3 p-3">
              <Avatar>
                <AvatarImage src={post.userAvatar} alt={post.userName} />
                <AvatarFallback>{post.userName.charAt(0)}</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{post.userName}</span>
                  <span className="text-xs text-muted-foreground">
                    {post.timestamp}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <Badge
                    className={`${
                      isFound
                        ? 'bg-blue-300 text-blue-900'
                        : 'bg-yellow-200 text-yellow-800'
                    }`}
                  >
                    {post.type}
                  </Badge>
                  <span className="text-sm line-clamp-1">
                    {post.content.text || 'No description'}
                  </span>
                </div>
              </div>

              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
