import api from '@/lib/api-client';
import { useMutation } from '@tanstack/react-query';
import type { PostFormType } from 'shared';

export function useCreatePost() {
  return useMutation({
    mutationKey: ['posts'],
    mutationFn: (data: PostFormType) =>
      api.post('/api/posts', data).then((res) => res.data),
  });
}
