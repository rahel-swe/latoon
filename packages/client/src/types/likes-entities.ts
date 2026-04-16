import type { Like } from '@contracts/shared/types/interaction-type';
import { ResourceType } from '@contracts/shared/types/resource-type';

export type LikeQueryParams = {
   resourceType: ResourceType;
   resourceId: string;
};

export type LikesSummary = {
   count: number;
   hasUserLiked: boolean;
};

export type LikesResponse = {
   success: boolean;
   message: string;
   data: {
      likes: Like[];
   } & LikesSummary;
};

export type LikesSummaryResponse = {
   success: boolean;
   data: LikesSummary;
};
