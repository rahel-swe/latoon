import apiClient from "@/src/lib/api-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Like } from "@contracts/shared/types/post-type";

export type LikeResponse = {
  success: boolean;
  message: string;
  data: Like[];
};

type LikeQueryParams = { resourceType: string; resourceId: string };

export const useResourceLikesQuery = ({
  resourceType,
  resourceId,
}: LikeQueryParams) =>
  useQuery<LikeResponse>({
    queryKey: ["likes", resourceType, resourceId],
    queryFn: () =>
      apiClient
        .get(`/api/likes/${resourceType}/${resourceId}`)
        .then((res) => res.data),
    enabled: !!resourceId,
    staleTime: 1000 * 7, // 7 seconds
    refetchInterval: 1000 * 10, // 10 seconds
  });

export const useLikeResourceMutation = (resourceType: string) => {
  const queryClient = useQueryClient();

  return useMutation<LikeResponse, Error, string>({
    mutationKey: ["likes", resourceType],
    mutationFn: (resourceId: string) =>
      apiClient
        .post(`/api/likes/${resourceType}/${resourceId}`)
        .then((res) => res.data),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData(["likes", resourceType, resourceId], data);
    },
  });
};

export const useUnlikeResourceMutation = (resourceType: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["likes", resourceType],
    mutationFn: (resourceId: string) =>
      apiClient
        .delete<LikeResponse>(`/api/likes/${resourceType}/${resourceId}`)
        .then((res) => res.data),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData(["likes", resourceType, resourceId], data);
    },
  });
};
