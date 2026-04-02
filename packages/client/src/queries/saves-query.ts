import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getResourceSummarySaves,
  SaveQueryParams,
  saveResource,
  SaveResponse,
  SavesSummaryResponse,
  unsaveResource,
} from "../services/saves-service";
import { ResourceType } from "@contracts/shared/types/resource-type";

export const useSavesSummaryQuery = ({
  resourceType,
  resourceId,
}: SaveQueryParams) =>
  useQuery({
    queryKey: ["saves", resourceType, resourceId, "Summary"],
    queryFn: () => getResourceSummarySaves(resourceType, resourceId),
    enabled: !!resourceId,
    staleTime: 1000 * 5,
    refetchInterval: 1000 * 7,
  });

export const useSaveResourceMutation = (resourceType: ResourceType) => {
  const queryClient = useQueryClient();

  return useMutation<SaveResponse, Error, string>({
    mutationKey: ["saves", resourceType],
    mutationFn: (resourceId) => saveResource(resourceType, resourceId),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData<SavesSummaryResponse>(
        ["saves", resourceType, resourceId, "summary"],
        (oldData) => {
          if (!oldData) return data;

          return {
            ...oldData,
            data: {
              count: data.data.count,
              hasUserSaved: data.data.hasUserSaved,
            },
          };
        },
      );
    },
  });
};

export const useUnsaveResourceMutation = (resourceType: ResourceType) => {
  const queryClient = useQueryClient();
  return useMutation<SaveResponse, Error, string>({
    mutationKey: ["saves", resourceType],
    mutationFn: (resourceId) => unsaveResource(resourceType, resourceId),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData<SavesSummaryResponse>(
        ["saves", resourceType, resourceId, "summary"],
        (oldData) => {
          if (!oldData) return data;

          return {
            ...oldData,
            data: {
              count: data.data.count,
              hasUserSaved: data.data.hasUserSaved,
            },
          };
        },
      );
    },
  });
};
