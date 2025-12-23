import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

import PostContent, { type PostContentType } from './post-content';
import PostFooter from './post-footer';
import PostHeader from './post-header';

export type PostType = 'Lost' | 'Found';
export type PostState = 'Resolved' | 'Open';

export type Post = {
  id?: string;
  type: PostType;
  state: PostState;
  userName: string;
  userAvatar?: string;
  timestamp: string;
  content: PostContentType;
};

export function PostCard({
  type,
  state,
  userName,
  userAvatar,
  timestamp,
  content,
}: Post) {
  const isFound = type === 'Found' ? true : false;
  const isResolved = state === 'Resolved' ? true : false;

  return (
    <Card className="basis-xs grow max-w-lg shadow-sm relative">
      <PostHeader
        userName={userName}
        userAvatar={userAvatar}
        timestamp={timestamp}
        isFound={isFound}
        type={type}
      />
      <Separator />
      <PostContent content={content} state={state} isResolved={isResolved} />
      <PostFooter />
    </Card>
  );
}
