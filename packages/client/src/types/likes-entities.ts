import { Like } from "@contracts/shared/types/post-type";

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
