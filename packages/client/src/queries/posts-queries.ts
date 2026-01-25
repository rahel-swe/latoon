/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from '@/lib/api-client';
import { usePostQueryStore } from '@/store/post-query-store';
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { type Post, type PostFormType } from 'contracts';

export type PostsFeedResponse = {
  success: boolean;
  data: Post[];
  pagination: {
    nextCursor: string | null;
    hasNextPage: boolean;
    limit: number;
  };
};

export const useInfinitePostsQuery = () => {
  const postQuery = usePostQueryStore((s) => s.postQuery);

  return useInfiniteQuery<PostsFeedResponse>({
    queryKey: ['posts', 'feed', postQuery],
    queryFn: async ({ pageParam = null }) => {
      const { data } = await apiClient.get('/api/posts', {
        params: {
          cursor: pageParam,
          search: postQuery.searchText,
          category: postQuery.category,
        },
      });
      return data;
    },
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.pagination.nextCursor ?? undefined,
  });
};

export const usePostByIdQuery = (id?: string) =>
  useQuery<{ data: Post }>({
    queryKey: ['posts', 'detail', id],
    queryFn: () => apiClient.get(`/api/posts/${id}`).then((res) => res.data),
    enabled: !!id,
  });

export const useCreatePostMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<Post, Error, PostFormType>({
    mutationKey: ['posts', 'create'],
    mutationFn: (data: PostFormType) =>
      apiClient.post('/api/posts', data).then((res) => res.data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['posts', 'feed'] }),
  });
};

export const useUpdatePostMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<Post, Error, Partial<PostFormType> & { id: string }>({
    mutationKey: ['posts', 'update'],
    mutationFn: ({ id, ...data }) =>
      apiClient.put(`/api/posts/${id}`, data).then((res) => res.data),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['posts', 'feed'] });
      queryClient.invalidateQueries({ queryKey: ['posts', 'update', id] });
    },
  });
};

export const useDeletePostMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationKey: ['posts', 'delete'],
    mutationFn: async (id) => await apiClient.delete(`/api/posts/${id}`),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['posts', 'feed'] });
      queryClient.invalidateQueries({ queryKey: ['posts', 'update', id] });
    },
  });
};
