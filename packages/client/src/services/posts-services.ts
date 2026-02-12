import apiClient from '@/src/lib/api-client';
import { PostType } from '@contracts/shared/types/post-types';

type GetPostsParams = {
  cursor?: unknown;
  search?: string;
  type?: PostType;
};

export const getPosts = (params: GetPostsParams = {}) =>
  apiClient.get('/api/posts', {
    params,
  });
