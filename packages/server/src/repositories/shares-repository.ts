import type { ResourceType } from "@contracts/shared/types/resource-type";
import { ShareModel } from "../models/share-model";

export const sharesRepository = {
  async findOne(
    userId: string,
    resourceId: string,
    resourceType: ResourceType,
  ) {
    return ShareModel.findOne({ user: userId, resourceId, resourceType });
  },

  async upsert(userId: string, resourceId: string, resourceType: ResourceType) {
    return ShareModel.findOneAndUpdate(
      { user: userId, resourceId, resourceType },
      { $set: { user: userId, resourceId, resourceType } },
      { upsert: true, returnDocument: "after" },
    );
  },

  async delete(userId: string, resourceId: string, resourceType: ResourceType) {
    return ShareModel.findOneAndDelete({
      user: userId,
      resourceId,
      resourceType,
    }).lean();
  },

  async deleteMany(resourceId: string, resourceType: ResourceType) {
    return ShareModel.deleteMany({ resourceId, resourceType });
  },

  async count(resourceId: string, resourceType: ResourceType) {
    return ShareModel.countDocuments({ resourceId, resourceType });
  },

  async exists(
    userId: string | undefined,
    resourceId: string,
    resourceType: ResourceType,
  ) {
    if (!userId) return false;
    return ShareModel.exists({ user: userId, resourceId, resourceType });
  },

  async findAll(resourceId: string, resourceType: ResourceType) {
    return ShareModel.find({ resourceId, resourceType })
      .populate("user", "name image")
      .lean();
  },
};
