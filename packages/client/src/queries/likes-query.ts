import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  LikeQueryParams,
  LikesResponse,
  LikesSummaryResponse,
} from "../types/likes-entities";
import {
  getResourceLikes,
  getLikesSummary,
  likeResource,
  unlikeResource,
} from "../services/likes-service";
import { ResourceType } from "@contracts/shared/types/resource-type";

export const useResourceLikesQuery = ({
  resourceType,
  resourceId,
}: LikeQueryParams) =>
  useQuery<LikesResponse>({
    queryKey: ["likes", resourceType, resourceId],
    queryFn: () => getResourceLikes(resourceType, resourceId),
    enabled: !!resourceId,
    staleTime: 1000 * 5, // 5 seconds
    refetchInterval: 1000 * 7, // 7 seconds
  });

export const useLikesSummaryQuery = ({
  resourceType,
  resourceId,
}: LikeQueryParams) =>
  useQuery<LikesSummaryResponse>({
    queryKey: ["likes", resourceType, resourceId, "summary"],
    queryFn: () => getLikesSummary(resourceType, resourceId),
    enabled: !!resourceId,
    staleTime: 1000 * 5,
    refetchInterval: 1000 * 7,
  });

export const useLikeResourceMutation = (resourceType: ResourceType) => {
  const queryClient = useQueryClient();

  return useMutation<LikesResponse, Error, string>({
    mutationKey: ["likes", resourceType],
    mutationFn: (resourceId: string) => likeResource(resourceType, resourceId),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData(["likes", resourceType, resourceId], data);

      queryClient.setQueryData<LikesSummaryResponse>(
        ["likes", resourceType, resourceId, "summary"],
        (oldData) => {
          if (!oldData) return data;

          return {
            ...oldData,
            data: {
              count: data.data.count,
              hasUserLiked: data.data.hasUserLiked,
            },
          };
        },
      );
    },
  });
};

export const useUnlikeResourceMutation = (resourceType: ResourceType) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["likes", resourceType],
    mutationFn: (resourceId: string) =>
      unlikeResource(resourceType, resourceId),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData(["likes", resourceType, resourceId], data);

      queryClient.setQueryData<LikesSummaryResponse>(
        ["likes", resourceType, resourceId, "summary"],
        (oldData) => {
          if (!oldData) return data;

          return {
            ...oldData,
            data: {
              count: data.data.count,
              hasUserLiked: data.data.hasUserLiked,
            },
          };
        },
      );
    },
  });
};
