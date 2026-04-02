import { ShareChannel } from "@contracts/shared/types/post-type";
import { ResourceType } from "@contracts/shared/types/resource-type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getResourceSummaryShares,
  ShareQueryParams,
  shareResource,
  ShareResponse,
  SharesSummaryResponse,
} from "../services/shares-service";
import { sharesKeys } from "./query-keys/shares-key";

export const useSharesSummaryQuery = ({
  resourceType,
  resourceId,
}: ShareQueryParams) =>
  useQuery({
    queryKey: sharesKeys.summary(resourceType, resourceId),
    queryFn: () => getResourceSummaryShares(resourceType, resourceId),
    enabled: !!resourceId,
    staleTime: 1000 * 5,
    refetchInterval: 1000 * 7,
  });

export const useShareResourceMutation = (resourceType: ResourceType) => {
  const queryClient = useQueryClient();

  return useMutation<
    ShareResponse,
    Error,
    { resourceId: string; channel: ShareChannel }
  >({
    mutationKey: sharesKeys.mutation(resourceType, "share"),
    mutationFn: ({ resourceId, channel }) =>
      shareResource(resourceType, resourceId, channel),
    onMutate: async ({ resourceId }) => {
      await queryClient.cancelQueries({
        queryKey: sharesKeys.summary(resourceType, resourceId),
      });

      const previousSummary = queryClient.getQueryData<SharesSummaryResponse>(
        sharesKeys.summary(resourceType, resourceId),
      );

      queryClient.setQueryData<SharesSummaryResponse>(
        sharesKeys.summary(resourceType, resourceId),
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            data: {
              count: oldData.data.count + 1,
            },
          };
        },
      );

      return { previousSummary };
    },
    onSuccess: (data, { resourceId }) => {
      queryClient.setQueryData<SharesSummaryResponse>(
        sharesKeys.summary(resourceType, resourceId),
        (oldData) => {
          if (!oldData) return data;

          return {
            ...oldData,
            data: {
              count: data.data.count,
            },
          };
        },
      );
    },
    onSettled: (_data, _error, { resourceId }) => {
      queryClient.invalidateQueries({
        queryKey: sharesKeys.summary(resourceType, resourceId),
      });
    },
  });
};
