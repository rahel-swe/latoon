import apiClient from '@/src/lib/api-client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Save } from '@contracts/shared/types/post-types';

export type SaveResponse = { success: boolean; data: Save[] };

// Get all saves for a post
export const usePostSavesQuery = (postId?: string) =>
  useQuery<SaveResponse>({
    queryKey: ['posts', 'saves', postId],
    queryFn: () =>
      apiClient.get(`/api/posts/${postId}/saves`).then((res) => res.data),
    enabled: !!postId,
  });

// Save a post
export const useSavePostMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<{ success: boolean; savesCount: number }, Error, string>({
    mutationKey: ['posts', 'save'],
    mutationFn: (postId: string) =>
      apiClient.post(`/api/posts/${postId}/saves`).then((res) => res.data),
    onSuccess: (_, postId) => {
      // Invalidate saves and post detail
      queryClient.invalidateQueries({ queryKey: ['posts', 'saves', postId] });
      queryClient.invalidateQueries({ queryKey: ['posts', 'detail', postId] });
    },
  });
};

// Unsave a post
export const useUnsavePostMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<{ success: boolean; savesCount: number }, Error, string>({
    mutationKey: ['posts', 'unsave'],
    mutationFn: (postId: string) =>
      apiClient.delete(`/api/posts/${postId}/saves`).then((res) => res.data),
    onSuccess: (_, postId) => {
      queryClient.invalidateQueries({ queryKey: ['posts', 'saves', postId] });
      queryClient.invalidateQueries({ queryKey: ['posts', 'detail', postId] });
    },
  });
};
