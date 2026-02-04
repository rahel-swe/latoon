import apiClient from '@/lib/api-client';

type GetPostsParams = {
  cursor?: unknown;
  search?: string;
  category?: string;
};

export const getPosts = (params: GetPostsParams = {}) =>
  apiClient.get('/api/posts', {
    params,
  });
