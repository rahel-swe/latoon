import { Card } from '@/components/ui/card';

import PostContent, { type PostContentType } from './post-content';
import PostFooter from './post-footer';
import PostHeader from './post-header';
import type { PostStatus, PostType } from 'shared';

export type PostCardProps = {
  id?: string;
  type: PostType;
  status: PostStatus;
  userName: string;
  userAvatar?: string;
  timestamp: string;
  content: PostContentType;
};

export function PostCard({
  type,
  status,
  userName,
  userAvatar,
  timestamp,
  content,
}: PostCardProps) {
  return (
    <Card className="basis-xs grow max-w-lg shadow-none relative">
      <PostHeader
        userName={userName}
        userAvatar={userAvatar}
        timestamp={timestamp}
        type={type}
      />
      <PostContent content={content} status={status} />
      <PostFooter />
    </Card>
  );
}
