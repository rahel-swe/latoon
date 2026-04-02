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

const savesKeys = {
  all: ["saves"] as const,
  summary: (resourceType: ResourceType, resourceId: string) =>
    [...savesKeys.all, "summary", resourceType, resourceId] as const,
  mutation: (resourceType: ResourceType, action: "save" | "unsave") =>
    [...savesKeys.all, "mutation", resourceType, action] as const,
};

export const useSavesSummaryQuery = ({
  resourceType,
  resourceId,
}: SaveQueryParams) =>
  useQuery({
    queryKey: savesKeys.summary(resourceType, resourceId),
    queryFn: () => getResourceSummarySaves(resourceType, resourceId),
    enabled: !!resourceId,
    staleTime: 1000 * 5,
    refetchInterval: 1000 * 7,
  });

export const useSaveResourceMutation = (resourceType: ResourceType) => {
  const queryClient = useQueryClient();

  return useMutation<SaveResponse, Error, string>({
    mutationKey: savesKeys.mutation(resourceType, "save"),
    mutationFn: (resourceId) => saveResource(resourceType, resourceId),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData<SavesSummaryResponse>(
        savesKeys.summary(resourceType, resourceId),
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
    mutationKey: savesKeys.mutation(resourceType, "unsave"),
    mutationFn: (resourceId) => unsaveResource(resourceType, resourceId),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData<SavesSummaryResponse>(
        savesKeys.summary(resourceType, resourceId),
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
