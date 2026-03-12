import { SaveModel } from "../models/save-model";

export const saveService = {
  async saveResource(user: string, resourceId: string, resourceType: string) {
    const result = await SaveModel.findOneAndUpdate(
      { user, resourceId, resourceType },
      { $set: { user, resourceId, resourceType } },
      { upsert: true, returnDocument: "after" },
    );
    const saves = await saveService.getResourceSaves(resourceId, resourceType);

    return { result, saves };
  },

  async unsaveResource(user: string, resourceId: string, resourceType: string) {
    const result = await SaveModel.findOneAndDelete({
      user,
      resourceId,
      resourceType,
    });

    const saves = await saveService.getResourceSaves(resourceId, resourceType);

    return { result, saves };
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
