import apiClient from '@/src/lib/api-client';
import type { ShareChannel } from '@contracts/shared/types/interaction-type';
import { ResourceType } from '@contracts/shared/types/resource-type';

export type ShareSummary = { count: number };

export type ShareResponse = {
   success: boolean;
   data: ShareSummary;
};

export type SharesSummaryResponse = {
   success: boolean;
   data: ShareSummary;
};

export type ShareQueryParams = {
   resourceType: ResourceType;
   resourceId: string;
};

export const getResourceSummaryShares = async (
   resourceType: ResourceType,
   resourceId: string
) => {
   const res = await apiClient.get<SharesSummaryResponse>(
      `/api/shares/${resourceType}/${resourceId}/summary`
   );
   return res.data;
};

export const shareResource = async (
   resourceType: ResourceType,
   resourceId: string,
   channel: ShareChannel
) => {
   const res = await apiClient.post<ShareResponse>(
      `/api/shares/${resourceType}/${resourceId}`,
      { channel }
   );
   return res.data;
};
