import { Post } from "@contracts/shared/types/post-types";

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
