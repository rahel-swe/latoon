import { LikeModel } from "../models/like-model";

export const likeService = {
  async likeResource(user: string, resourceId: string, resourceType: string) {
    return LikeModel.findOneAndUpdate(
      { user, resourceId, resourceType },
      { $set: { user, resourceId, resourceType } },
      { upsert: true, returnDocument: "after" },
    );
  },

  async unlikeResource(user: string, resourceId: string, resourceType: string) {
    return LikeModel.findOneAndDelete({
      user,
      resourceId,
      resourceType,
    }).lean();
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
