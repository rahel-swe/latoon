import type { ResourceType } from '@contracts/shared/types/resource-type';
import { SaveModel } from '../models/save-model';

export const savesRepository = {
   async findOne(
      userId: string,
      resourceId: string,
      resourceType: ResourceType
   ) {
      return SaveModel.findOne({ user: userId, resourceId, resourceType });
   },

   async upsert(
      userId: string,
      resourceId: string,
      resourceType: ResourceType
   ) {
      return SaveModel.findOneAndUpdate(
         { user: userId, resourceId, resourceType },
         { $set: { user: userId, resourceId, resourceType } },
         { upsert: true, returnDocument: 'after' }
      );
   },

   async delete(
      userId: string,
      resourceId: string,
      resourceType: ResourceType
   ) {
      return SaveModel.findOneAndDelete({
         user: userId,
         resourceId,
         resourceType,
      }).lean();
   },

   async deleteMany(resourceId: string, resourceType: ResourceType) {
      return SaveModel.deleteMany({ resourceId, resourceType });
   },

   async count(resourceId: string, resourceType: ResourceType) {
      return SaveModel.countDocuments({ resourceId, resourceType });
   },

   async exists(
      userId: string | undefined,
      resourceId: string,
      resourceType: ResourceType
   ) {
      if (!userId) return false;
      return SaveModel.exists({ user: userId, resourceId, resourceType });
   },

   async findAll(resourceId: string, resourceType: ResourceType) {
      return SaveModel.find({ resourceId, resourceType })
         .populate('user', 'name image')
         .lean();
   },
};
