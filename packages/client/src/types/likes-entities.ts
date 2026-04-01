import { Like } from "@contracts/shared/types/post-type";
import { ResourceType } from "@contracts/shared/types/resource-type";

export type LikeQueryParams = {
  resourceType: ResourceType;
  resourceId: string;
};

export type LikeResponse = {
  success: boolean;
  message: string;
  data: Like[];
};

export type LikesEngage = {
  count: number;
  hasUserLiked: boolean;
};

export type LikesEngageResponse = {
  success: boolean;
  data: LikesEngage;
};
