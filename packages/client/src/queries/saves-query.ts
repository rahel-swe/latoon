import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getResourceEngageSaves,
  SaveQueryParams,
  saveResource,
  unsaveResource,
} from "../services/saves-service";
import { ResourceType } from "@contracts/shared/types/resource-type";

export const useSavesEngageQuery = ({
  resourceType,
  resourceId,
}: SaveQueryParams) =>
  useQuery({
    queryKey: ["saves", resourceType, resourceId, "engage"],
    queryFn: () => getResourceEngageSaves(resourceType, resourceId),
    enabled: !!resourceId,
  });

export const useSaveResourceMutation = (resourceType: ResourceType) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, Error, string>({
    mutationKey: ["saves", resourceType],
    mutationFn: (resourceId) => saveResource(resourceType, resourceId),
    onSuccess: (_, resourceId) => {
      queryClient.invalidateQueries({
        queryKey: ["saves", resourceType, resourceId, "engage"],
      });
    },
  });
};

export const useUnsaveResourceMutation = (resourceType: ResourceType) => {
  const queryClient = useQueryClient();
  return useMutation<unknown, Error, string>({
    mutationKey: ["saves", resourceType],
    mutationFn: (resourceId) => unsaveResource(resourceType, resourceId),
    onSuccess: (_, resourceId) => {
      queryClient.invalidateQueries({
        queryKey: ["saves", resourceType, resourceId, "engage"],
      });
    },
  });
};
