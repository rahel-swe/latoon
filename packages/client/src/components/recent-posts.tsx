import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { Post } from './post/post-card';

interface RecentPostsProps {
  posts: Post[];
}

export function RecentPosts({ posts }: RecentPostsProps) {
  return (
    <div className="max-w-xs rounded-md border shadow-sm bg-card">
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
            </li>
          );
        })}
      </ul>
    </div>
  );
}
