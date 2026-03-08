import { usePostQueryStore } from "@/src/store/post-query-store";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { Post, PostFormType } from "@contracts/shared/types/post-types";
import {
  createPost,
  deletePost,
  getPostById,
  getPosts,
  updatePost,
} from "@/src/services/post-service";
import { InfinitePostsQueryResponse } from "../types/post-entities";

export const useInfinitePostsQuery = () => {
  const postQuery = usePostQueryStore((s) => s.postQuery);

  return useInfiniteQuery<InfinitePostsQueryResponse>({
    queryKey: ["posts", "feed", postQuery],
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

export const usePostByIdQuery = (id: string) =>
  useQuery<{ data: Post }>({
    queryKey: ["posts", "detail", id],
    queryFn: () => getPostById(id),
    enabled: !!id,
  });

export const useCreatePostMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<Post, Error, PostFormType>({
    mutationKey: ["posts", "create"],
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts", "feed"] });
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
};

export const useUpdatePostMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<Post, Error, Partial<PostFormType> & { id: string }>({
    mutationKey: ["posts", "update"],
    mutationFn: updatePost,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["posts", "feed"] });
      queryClient.invalidateQueries({ queryKey: ["posts", "update", id] });
      queryClient.invalidateQueries({ queryKey: ["events", id] });
    },
  });
};

export const useDeletePostMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["posts", "delete"],
    mutationFn: deletePost,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["posts", "feed"] });
      queryClient.invalidateQueries({ queryKey: ["posts", "update", id] });
      queryClient.invalidateQueries({ queryKey: ["events", id] });
    },
  });
};
