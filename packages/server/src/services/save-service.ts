import { getRequestContext } from "../context/request-context";
import { BadRequestError } from "../errors/bad-request-error";
import { SaveModel } from "../models/save-model";

export const saveService = {
  async saveResource(resourceId: string, resourceType: string) {
    const ctx = getRequestContext();

    if (!ctx.user?.id) throw new BadRequestError("User id required");

    const user = ctx.user.id;

    const result = await SaveModel.findOneAndUpdate(
      { user, resourceId, resourceType },
      { $set: { user, resourceId, resourceType } },
      { upsert: true, returnDocument: "after" },
    );
    const saves = await saveService.getResourceSaves(resourceId, resourceType);

    return { result, saves };
  },

  async unsaveResource(resourceId: string, resourceType: string) {
    const ctx = getRequestContext();

    if (!ctx.user?.id) throw new BadRequestError("User id required");

    const user = ctx.user.id;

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
