import { LikeModel } from "../models/like-model";

export const likeService = {
  async likeResource(user: string, resourceId: string, resourceType: string) {
    const result = await LikeModel.findOneAndUpdate(
      { user, resourceId, resourceType },
      { $set: { user, resourceId, resourceType } },
      { upsert: true, returnDocument: "after" },
    );
    const likes = await likeService.getResourceLikes(resourceId, resourceType);

    return {
      result,
      likes,
    };
  },

  async unlikeResource(user: string, resourceId: string, resourceType: string) {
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

  async deleteResourceLikes(resourceId: string, resourceType: string) {
    return LikeModel.deleteMany({ resourceId, resourceType });
  },
};
