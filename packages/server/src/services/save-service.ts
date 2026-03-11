import { SaveModel } from "../models/save-model";

export const saveService = {
  async saveResource(user: string, resourceId: string, resourceType: string) {
    return SaveModel.findOneAndUpdate(
      { user, resourceId, resourceType },
      { $set: { user, resourceId, resourceType } },
      { upsert: true, returnDocument: "after" },
    );
  },

  async unsaveResource(user: string, resourceId: string, resourceType: string) {
    return SaveModel.findOneAndDelete({ user, resourceId, resourceType });
  },

  async getResourceSaves(resourceId: string, resourceType: string) {
    return SaveModel.find({ resourceId, resourceType })
      .populate("user", "name image")
      .lean();
  },

  async countResourceSaves(resourceId: string, resourceType: string) {
    return SaveModel.countDocuments({ resourceId, resourceType });
  },

  async deleteResourceSaves(resourceId: string, resourceType: string) {
    return SaveModel.deleteMany({ resourceId, resourceType });
  },
};
