import type { ResourceType } from '@contracts/shared/types/resource-type';
import type { ShareChannel } from '@contracts/shared/types/interaction-type';
import { ShareModel } from '../models/share-model';

export const sharesRepository = {
   async create(
      userId: string,
      resourceId: string,
      resourceType: ResourceType,
      channel: ShareChannel
   ) {
      return ShareModel.create({
         user: userId,
         resourceId,
         resourceType,
         channel,
      });
   },

   async deleteMany(resourceId: string, resourceType: ResourceType) {
      return ShareModel.deleteMany({ resourceId, resourceType });
   },

   async count(resourceId: string, resourceType: ResourceType) {
      return ShareModel.countDocuments({ resourceId, resourceType });
   },

   async findAll(resourceId: string, resourceType: ResourceType) {
      return ShareModel.find({ resourceId, resourceType })
         .populate('user', 'name image')
         .sort({ createdAt: -1 })
         .lean();
   },
};
