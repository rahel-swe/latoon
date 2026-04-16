import { usePostQueryStore } from '@/src/store/post-query-store';
import {
   useInfiniteQuery,
   useMutation,
   useQuery,
   useQueryClient,
} from '@tanstack/react-query';
import type { Post, PostFormType } from '@contracts/shared/types/post-type';
import {
   createPost,
   deletePost,
   getPostById,
   getPosts,
   updatePost,
} from '@/src/services/posts-service';
import { InfinitePostsQueryResponse } from '../types/post-entities';
import { feedKeys } from './query-keys/feed-key';

export const useInfinitePostsQuery = () => {
   const postQuery = usePostQueryStore((s) => s.postQuery);

   return useInfiniteQuery<InfinitePostsQueryResponse>({
      queryKey: feedKeys.list({ ...postQuery, type: 'post' }),
      queryFn: async ({ pageParam = null }) => {
         const { data } = await getPosts({
            cursor: pageParam,
            search: postQuery.search,
         });
         return data;
      },
      initialPageParam: null,
      getNextPageParam: (lastPage) =>
         lastPage.pagination?.nextCursor ?? undefined,
   });
};

export const usePostByIdQuery = (postId: string) =>
   useQuery<{ data: Post }>({
      queryKey: feedKeys.detail(postId),
      queryFn: () => getPostById(postId),
      enabled: !!postId,
   });

export const useCreatePostMutation = () => {
   const queryClient = useQueryClient();

   return useMutation<Post, Error, PostFormType>({
      mutationKey: feedKeys.mutation('create'),
      mutationFn: createPost,
      onSuccess: () => {
         queryClient.invalidateQueries({
            queryKey: feedKeys.all,
         });
      },
   });
};

export const useUpdatePostMutation = () => {
   const queryClient = useQueryClient();

   return useMutation<Post, Error, Partial<PostFormType> & { id: string }>({
      mutationKey: feedKeys.mutation('update'),
      mutationFn: updatePost,
      onSuccess: (_, { id }) => {
         queryClient.invalidateQueries({
            queryKey: feedKeys.all,
         });

         queryClient.invalidateQueries({
            queryKey: feedKeys.detail(id),
         });
      },
   });
};

export const useDeletePostMutation = () => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: feedKeys.mutation('delete'),
      mutationFn: deletePost,
      onSuccess: (_, id) => {
         queryClient.invalidateQueries({
            queryKey: feedKeys.all,
         });

         queryClient.invalidateQueries({
            queryKey: feedKeys.detail(id),
         });
      },
   });
};
