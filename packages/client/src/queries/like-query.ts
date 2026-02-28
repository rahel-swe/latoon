import apiClient from '@/src/lib/api-client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Like } from '@contracts/shared/types/post-types';

export type LikeResponse = { success: boolean; data: Like[] };

// Get all likes for a post
export const usePostLikesQuery = (postId?: string) =>
  useQuery<LikeResponse>({
    queryKey: ['posts', 'likes', postId],
    queryFn: () =>
      apiClient.get(`/api/posts/${postId}/likes`).then((res) => res.data),
    enabled: !!postId,
  });

// Like a post
export const useLikePostMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<{ success: boolean; likesCount: number }, Error, string>({
    mutationKey: ['posts', 'like'],
    mutationFn: (postId: string) =>
      apiClient.post(`/api/posts/${postId}/likes`).then((res) => res.data),
    onSuccess: (_, postId) => {
      // Invalidate likes and post detail
      queryClient.invalidateQueries({ queryKey: ['posts', 'likes', postId] });
      queryClient.invalidateQueries({ queryKey: ['posts', 'detail', postId] });
    },
  });
};

// Unlike a post
export const useUnlikePostMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<{ success: boolean; likesCount: number }, Error, string>({
    mutationKey: ['posts', 'unlike'],
    mutationFn: (postId: string) =>
      apiClient.delete(`/api/posts/${postId}/likes`).then((res) => res.data),
    onSuccess: (_, postId) => {
      queryClient.invalidateQueries({ queryKey: ['posts', 'likes', postId] });
      queryClient.invalidateQueries({ queryKey: ['posts', 'detail', postId] });
    },
  });
};
