import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  LikeQueryParams,
  LikeResponse,
  LikesEngageResponse,
} from "../types/likes-entities";
import {
  getResourceLikes,
  getLikesEngage,
  likeResource,
  unlikeResource,
} from "../services/likes-service";
import { ResourceType } from "@contracts/shared/types/resource-type";

export const useResourceLikesQuery = ({
  resourceType,
  resourceId,
}: LikeQueryParams) =>
  useQuery<LikeResponse>({
    queryKey: ["likes", resourceType, resourceId],
    queryFn: () => getResourceLikes(resourceType, resourceId),
    enabled: !!resourceId,
    staleTime: 1000 * 7, // 7 seconds
    refetchInterval: 1000 * 10, // 10 seconds
  });

export const useLikesEngageQuery = ({
  resourceType,
  resourceId,
}: LikeQueryParams) =>
  useQuery<LikesEngageResponse>({
    queryKey: ["likes", resourceType, resourceId, "engage"],
    queryFn: () => getLikesEngage(resourceType, resourceId),
    enabled: Boolean(resourceId),
    staleTime: 1000 * 7,
    refetchInterval: 1000 * 10,
    refetchIntervalInBackground: true,
  });

export const useLikeResourceMutation = (resourceType: ResourceType) => {
  const queryClient = useQueryClient();

  return useMutation<LikeResponse, Error, string>({
    mutationKey: ["likes", resourceType],
    mutationFn: (resourceId: string) => likeResource(resourceType, resourceId),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData(["likes", resourceType, resourceId], data);
      queryClient.invalidateQueries({
        queryKey: ["likes", resourceType, resourceId, "engage"],
      });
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

      queryClient.invalidateQueries({
        queryKey: ["likes", resourceType, resourceId, "engage"],
      });
    },
  });
};
