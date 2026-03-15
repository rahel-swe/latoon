import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import {
  createComment,
  deleteComment,
  getComments,
  getReplies,
  updateComment,
} from "../services/comments-service";
import { InfiniteCommentsQueryResponse } from "../types/post-entities";

export type CommentResponse = {
  success: boolean;
  message?: string;
  data: Comment[];
};

export const useInfiniteCommentsQuery = (postId: string) => {
  return useInfiniteQuery<InfiniteCommentsQueryResponse>({
    queryKey: ["comments", "post", postId],
    queryFn: async ({ pageParam = null }) => {
      const { data } = await getComments(
        {
          cursor: pageParam,
        },
        postId,
      );
      return data;
    },
    initialPageParam: null,
    getNextPageParam: (lastPage) =>
      lastPage.pagination?.nextCursor ?? undefined,
  });
};

export const useInfiniteRepliesQuery = (parentId: string) => {
  return useInfiniteQuery<InfiniteCommentsQueryResponse>({
    queryKey: ["comments", "replies", parentId],
    queryFn: async ({ pageParam = null }) => {
      const { data } = await getReplies(
        {
          cursor: pageParam,
        },
        parentId,
      );
      return data;
    },
    initialPageParam: null,
    getNextPageParam: (lastPage) =>
      lastPage.pagination?.nextCursor ?? undefined,
  });
};

export const useCreateCommentMutation = (postId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments", "post", postId],
      });
    },
  });
};

export const useUpdateCommentMutation = (postId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["comments", "post", postId],
    mutationFn: updateComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments", "post", postId],
      });
    },
  });
};

export const useDeleteCommentMutation = (postId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["comments", "post", postId],
    mutationFn: deleteComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", "post", postId] });
    },
  });
};
