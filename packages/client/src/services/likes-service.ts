import apiClient from "@/src/lib/api-client";
import { LikeResponse, LikesEngageResponse } from "../types/likes-entities";
import { ResourceType } from "@contracts/shared/types/resource-type";

export const getResourceLikes = async (
  resourceType: ResourceType,
  resourceId: string,
) => {
  const res = await apiClient.get<LikeResponse>(
    `/api/likes/${resourceType}/${resourceId}`,
  );
  return res.data;
};

export const getLikesEngage = async (
  resourceType: ResourceType,
  resourceId: string,
) => {
  const res = await apiClient.get<LikesEngageResponse>(
    `/api/likes/${resourceType}/${resourceId}/engage`,
  );
  return res.data;
};

export const likeResource = async (
  resourceType: ResourceType,
  resourceId: string,
) => {
  const res = await apiClient.post<LikeResponse>(
    `/api/likes/${resourceType}/${resourceId}`,
  );
  return res.data;
};

export const unlikeResource = async (
  resourceType: ResourceType,
  resourceId: string,
) => {
  const res = await apiClient.delete<LikeResponse>(
    `/api/likes/${resourceType}/${resourceId}`,
  );
  return res.data;
};
