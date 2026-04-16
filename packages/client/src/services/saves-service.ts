import apiClient from '@/src/lib/api-client';
import type { Save } from '@contracts/shared/types/interaction-type';
import { ResourceType } from '@contracts/shared/types/resource-type';

export type SaveSummary = { count: number; hasUserSaved: boolean };

export type SaveResponse = {
   success: boolean;
   data: {
      saves: Save[];
   } & SaveSummary;
};

export type SavesSummaryResponse = {
   success: boolean;
   data: SaveSummary;
};

export type SaveQueryParams = {
   resourceType: ResourceType;
   resourceId: string;
};

export const getResourceSummarySaves = async (
   resourceType: ResourceType,
   resourceId: string
) => {
   const res = await apiClient.get<SavesSummaryResponse>(
      `/api/saves/${resourceType}/${resourceId}/summary`
   );
   return res.data;
};

export const saveResource = async (
   resourceType: ResourceType,
   resourceId: string
) => {
   const res = await apiClient.post<SaveResponse>(
      `/api/saves/${resourceType}/${resourceId}`
   );
   return res.data;
};

export const unsaveResource = async (
   resourceType: ResourceType,
   resourceId: string
) => {
   const res = await apiClient.delete<SaveResponse>(
      `/api/saves/${resourceType}/${resourceId}`
   );
   return res.data;
};
