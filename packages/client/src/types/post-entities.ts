import type { Post } from '@contracts/shared/types/post-type';
import type { Comment } from '@contracts/shared/types/comment-type';

export type PostsFilterQueryType = {
   cursor?: unknown;
   search?: string;
};

export type InfinitePostsQueryResponse = {
   success: boolean;
   data: Post[];
   pagination?: {
      nextCursor: string | null;
      hasNextPage: boolean;
      limit: number;
   };
};

export type InfiniteCommentsQueryResponse = {
   success: boolean;
   data: Comment[];
   pagination?: {
      nextCursor: string | null;
      hasNextPage: boolean;
      limit: number;
   };
};
