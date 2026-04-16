import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
   LikeQueryParams,
   LikesResponse,
   LikesSummaryResponse,
} from '../types/likes-entities';
import {
   getResourceLikes,
   getLikesSummary,
   likeResource,
   unlikeResource,
} from '../services/likes-service';
import { ResourceType } from '@contracts/shared/types/resource-type';
import { likesKeys } from './query-keys/likes-key';

export const useResourceLikesQuery = ({
   resourceType,
   resourceId,
}: LikeQueryParams) =>
   useQuery<LikesResponse>({
      queryKey: likesKeys.list(resourceType, resourceId),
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
      queryKey: likesKeys.summary(resourceType, resourceId),
      queryFn: () => getLikesSummary(resourceType, resourceId),
      enabled: !!resourceId,
      staleTime: 1000 * 5,
      refetchInterval: 1000 * 7,
   });

export const useLikeResourceMutation = (resourceType: ResourceType) => {
   const queryClient = useQueryClient();

   return useMutation<LikesResponse, Error, string>({
      mutationKey: likesKeys.mutation(resourceType, 'like'),
      mutationFn: (resourceId: string) =>
         likeResource(resourceType, resourceId),
      onSuccess: (data, resourceId) => {
         queryClient.setQueryData(
            likesKeys.list(resourceType, resourceId),
            data
         );

         queryClient.setQueryData<LikesSummaryResponse>(
            likesKeys.summary(resourceType, resourceId),
            (oldData) => {
               if (!oldData) return data;

               return {
                  ...oldData,
                  data: {
                     count: data.data.count,
                     hasUserLiked: data.data.hasUserLiked,
                  },
               };
            }
         );
      },
   });
};

export const useUnlikeResourceMutation = (resourceType: ResourceType) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: likesKeys.mutation(resourceType, 'unlike'),
      mutationFn: (resourceId: string) =>
         unlikeResource(resourceType, resourceId),
      onSuccess: (data, resourceId) => {
         queryClient.setQueryData(
            likesKeys.list(resourceType, resourceId),
            data
         );

         queryClient.setQueryData<LikesSummaryResponse>(
            likesKeys.summary(resourceType, resourceId),
            (oldData) => {
               if (!oldData) return data;

               return {
                  ...oldData,
                  data: {
                     count: data.data.count,
                     hasUserLiked: data.data.hasUserLiked,
                  },
               };
            }
         );
      },
   });
};
