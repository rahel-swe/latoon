// repository/likesRepository.ts
import type { ResourceType } from '@contracts/shared/types/resource-type';
import { LikeModel } from '../models/like-model';

export const likesRepository = {
   async findOne(
      userId: string,
      resourceId: string,
      resourceType: ResourceType
   ) {
      return LikeModel.findOne({ user: userId, resourceId, resourceType });
   },

   async upsert(
      userId: string,
      resourceId: string,
      resourceType: ResourceType
   ) {
      return LikeModel.findOneAndUpdate(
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
      return LikeModel.findOneAndDelete({
         user: userId,
         resourceId,
         resourceType,
      }).lean();
   },

   async deleteMany(resourceId: string, resourceType: ResourceType) {
      return LikeModel.deleteMany({ resourceId, resourceType });
   },

   async count(resourceId: string, resourceType: ResourceType) {
      return LikeModel.countDocuments({ resourceId, resourceType });
   },

   async exists(
      userId: string | undefined,
      resourceId: string,
      resourceType: ResourceType
   ) {
      if (!userId) return false;
      return LikeModel.exists({ user: userId, resourceId, resourceType });
   },

   async findAll(resourceId: string, resourceType: ResourceType) {
      return LikeModel.find({ resourceId, resourceType })
         .populate('user', 'name image')
         .lean();
   },
};
