import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  createComment,
  deleteComment,
  getComments,
  getCommentsSummary,
  getCommentsReplies,
  updateComment,
} from "../services/comments-service";
import { InfiniteCommentsQueryResponse } from "../types/post-entities";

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
      const { data } = await getCommentsReplies(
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

export const useCommentsSummaryQuery = (postId: string, parentId?: string) =>
  useQuery({
    queryKey: ["comments", "post", "summary", postId, parentId],
    queryFn: () => getCommentsSummary(postId, parentId),
    enabled: !!postId,
    staleTime: 1000 * 5,
    refetchInterval: 1000 * 7,
  });

export const useCreateCommentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComment,
    onSuccess: (_, { postId }) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", "post", postId],
      });
      queryClient.invalidateQueries({
        queryKey: ["comments", "post", "summary", postId],
      });
    },
  });
};

export const useUpdateCommentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateComment,
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", "post", id],
      });
    },
  });
};

export const useDeleteCommentMutation = (postId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", "post", postId] });
      queryClient.invalidateQueries({
        queryKey: ["comments", "post", "summary", postId],
      });
    },
  });
};
