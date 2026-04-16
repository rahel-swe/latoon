import type { CommentFormType } from '@contracts/shared/types/comment-type';
import {
   useInfiniteQuery,
   useMutation,
   useQuery,
   useQueryClient,
} from '@tanstack/react-query';
import {
   createComment,
   deleteComment,
   getComments,
   getCommentsSummary,
   getCommentsReplies,
   updateComment,
} from '../services/comments-service';
import { InfiniteCommentsQueryResponse } from '../types/post-entities';
import { commentsKeys } from './query-keys/comments-key';

type UpdateCommentMutationInput = {
   id: string;
   postId: string;
   parentId?: string;
   content: CommentFormType['content'];
};

export const useInfiniteCommentsQuery = (postId: string) => {
   return useInfiniteQuery<InfiniteCommentsQueryResponse>({
      queryKey: commentsKeys.list(postId),
      queryFn: async ({ pageParam = null }) => {
         const { data } = await getComments(
            {
               cursor: pageParam,
            },
            postId
         );
         return data;
      },
      initialPageParam: null,
      getNextPageParam: (lastPage) =>
         lastPage.pagination?.nextCursor ?? undefined,
      staleTime: 1000 * 5,
      refetchInterval: 1000 * 7,
   });
};

export const useInfiniteRepliesQuery = (parentId: string) => {
   return useInfiniteQuery<InfiniteCommentsQueryResponse>({
      queryKey: commentsKeys.replies(parentId),
      queryFn: async ({ pageParam = null }) => {
         const { data } = await getCommentsReplies(
            {
               cursor: pageParam,
            },
            parentId
         );
         return data;
      },
      initialPageParam: null,
      getNextPageParam: (lastPage) =>
         lastPage.pagination?.nextCursor ?? undefined,

      staleTime: 1000 * 5,
      refetchInterval: 1000 * 7,
   });
};

export const useCommentsSummaryQuery = (postId: string, parentId?: string) =>
   useQuery({
      queryKey: commentsKeys.summary(postId, parentId),
      queryFn: () => getCommentsSummary(postId, parentId),
      enabled: !!postId,
      staleTime: 1000 * 5,
      refetchInterval: 1000 * 7,
   });

export const useCreateCommentMutation = () => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: commentsKeys.mutation('create'),
      mutationFn: createComment,
      onSuccess: (_, { postId }) => {
         queryClient.invalidateQueries({
            queryKey: commentsKeys.list(postId),
         });
         queryClient.invalidateQueries({
            queryKey: commentsKeys.summary(postId),
         });
      },
   });
};

export const useUpdateCommentMutation = () => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: commentsKeys.mutation('update'),
      mutationFn: updateComment,
      onSuccess: (_, { postId, parentId }: UpdateCommentMutationInput) => {
         queryClient.invalidateQueries({
            queryKey: parentId
               ? commentsKeys.replies(parentId)
               : commentsKeys.list(postId),
         });
      },
   });
};

export const useDeleteCommentMutation = (postId: string) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: commentsKeys.mutation('delete'),
      mutationFn: deleteComment,
      onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: commentsKeys.list(postId) });
         queryClient.invalidateQueries({
            queryKey: commentsKeys.summary(postId),
         });
      },
   });
};
