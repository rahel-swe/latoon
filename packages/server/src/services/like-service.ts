import { getRequestContext } from "../context/request-context";
import { BadRequestError } from "../errors/bad-request-error";
import { LikeModel } from "../models/like-model";

export const likeService = {
  async likeResource(resourceId: string, resourceType: string) {
    const ctx = getRequestContext();

    if (!ctx.user?.id) throw new BadRequestError("User id required");

    const user = ctx.user.id;

    const result = await LikeModel.findOneAndUpdate(
      { user, resourceId, resourceType },
      { $set: { user, resourceId, resourceType } },
      { upsert: true, returnDocument: "after" },
    );
    const likes = await this.getResourceLikes(resourceId, resourceType);

    return {
      result,
      likes,
    };
  },

  async getPostLikesEngage(resourceId: string, resourceType: string) {
    const ctx = getRequestContext();
    const count = await likeService.countResourceLikes(
      resourceId,
      resourceType,
    );
    const hasUserLiked = await likeService.findHasUserLiked(
      resourceId,
      resourceType,
      ctx.user?.id,
    );

    return {
      count,
      hasUserLiked: Boolean(hasUserLiked),
    };
  },

  async unlikeResource(resourceId: string, resourceType: string) {
    const ctx = getRequestContext();

    if (!ctx.user?.id) throw new BadRequestError("User id required");

    const user = ctx.user.id;

    const result = await LikeModel.findOneAndDelete({
      user,
      resourceId,
      resourceType,
    }).lean();

    const likes = await likeService.getResourceLikes(resourceId, resourceType);

    return {
      result,
      likes,
    };
  },

  async getResourceLikes(resourceId: string, resourceType: string) {
    return LikeModel.find({ resourceId, resourceType })
      .populate("user", "name image")
      .lean();
  },

  async countResourceLikes(resourceId: string, resourceType: string) {
    return LikeModel.countDocuments({ resourceId, resourceType });
  },

  async findHasUserLiked(
    resourceId: string,
    resourceType: string,
    userId?: string,
  ) {
    return LikeModel.exists({
      resourceId,
      resourceType,
      user: userId,
    });
  },

  async deleteResourceLikes(resourceId: string, resourceType: string) {
    return LikeModel.deleteMany({ resourceId, resourceType });
  },
};
