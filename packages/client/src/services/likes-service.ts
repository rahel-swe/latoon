import apiClient from '@/src/lib/api-client';
import { LikesResponse, LikesSummaryResponse } from '../types/likes-entities';
import { ResourceType } from '@contracts/shared/types/resource-type';

export const getResourceLikes = async (
   resourceType: ResourceType,
   resourceId: string
) => {
   const res = await apiClient.get<LikesResponse>(
      `/api/likes/${resourceType}/${resourceId}`
   );
   return res.data;
};

export const getLikesSummary = async (
   resourceType: ResourceType,
   resourceId: string
) => {
   const res = await apiClient.get<LikesSummaryResponse>(
      `/api/likes/${resourceType}/${resourceId}/summary`
   );
   return res.data;
};

export const likeResource = async (
   resourceType: ResourceType,
   resourceId: string
) => {
   const res = await apiClient.post<LikesResponse>(
      `/api/likes/${resourceType}/${resourceId}`
   );
   return res.data;
};

export const unlikeResource = async (
   resourceType: ResourceType,
   resourceId: string
) => {
   const res = await apiClient.delete<LikesResponse>(
      `/api/likes/${resourceType}/${resourceId}`
   );
   return res.data;
};
