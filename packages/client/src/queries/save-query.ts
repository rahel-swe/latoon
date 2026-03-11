import apiClient from "@/src/lib/api-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Save } from "@contracts/shared/types/post-type";

export type SaveResponse = { success: boolean; message: string; data: Save[] };
type SaveQueryParams = { resourceType: string; resourceId: string };

// Get all saves for a post
export const usePostSavesQuery = ({
  resourceType,
  resourceId,
}: SaveQueryParams) =>
  useQuery<SaveResponse>({
    queryKey: ["saves", resourceType, resourceId],
    queryFn: () =>
      apiClient
        .get(`/api/saves/${resourceType}/${resourceId}`)
        .then((res) => res.data),
    enabled: !!resourceId,
  });

// Save a post
export const useSavePostMutation = (resourceType: string) => {
  const queryClient = useQueryClient();
  return useMutation<SaveResponse, Error, string>({
    mutationKey: ["saves", resourceType],
    mutationFn: (resourceId) =>
      apiClient
        .post(`/api/saves/${resourceType}/${resourceId}`)
        .then((res) => res.data),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData(["saves", resourceType, resourceId], data);
    },
  });
};

// Unsave a post
export const useUnsavePostMutation = (resourceType: string) => {
  const queryClient = useQueryClient();
  return useMutation<{ success: boolean; savesCount: number }, Error, string>({
    mutationKey: ["saves", resourceType],
    mutationFn: (resourceId) =>
      apiClient
        .delete(`/api/saves/${resourceType}/${resourceId}`)
        .then((res) => res.data),
    onSuccess: (data, resourceId) => {
      queryClient.setQueryData(["saves", resourceType, resourceId], data);
    },
  });
};
