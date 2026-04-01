import apiClient from "@/src/lib/api-client";
import { ResourceType } from "@contracts/shared/types/resource-type";

export type SaveEngage = { count: number; hasUserSaved: boolean };

export type SavesEngageResponse = {
  success: boolean;
  data: SaveEngage;
};

export type SaveQueryParams = {
  resourceType: ResourceType;
  resourceId: string;
};

export const getResourceEngageSaves = async (
  resourceType: ResourceType,
  resourceId: string,
) => {
  const res = await apiClient.get<SavesEngageResponse>(
    `/api/saves/${resourceType}/${resourceId}/engage`,
  );
  return res.data;
};

export const saveResource = async (
  resourceType: ResourceType,
  resourceId: string,
) => {
  const res = await apiClient.post<SavesEngageResponse>(
    `/api/saves/${resourceType}/${resourceId}`,
  );
  return res.data;
};

export const unsaveResource = async (
  resourceType: ResourceType,
  resourceId: string,
) => {
  const res = await apiClient.delete<SavesEngageResponse>(
    `/api/saves/${resourceType}/${resourceId}`,
  );
  return res.data;
};
