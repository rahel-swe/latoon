import type { ResourceType } from '@contracts/shared/types/resource-type';
import type { ShareChannel } from '@contracts/shared/types/interaction-type';
import { getRequestContext } from '../context/request-context';
import { BadRequestError } from '../errors/bad-request-error';
import { sharesRepository } from '../repositories/shares-repository';

function requireUserId() {
   const ctx = getRequestContext();
   if (!ctx.user?.id) throw new BadRequestError('User id required');
   return ctx.user.id;
}

export const sharesService = {
   async shareResource(
      resourceId: string,
      resourceType: ResourceType,
      channel: ShareChannel
   ) {
      const userId = requireUserId();

      const result = await sharesRepository.create(
         userId,
         resourceId,
         resourceType,
         channel
      );
      const count = await sharesRepository.count(resourceId, resourceType);

      return { result, count };
   },

   async getResourceShares(resourceId: string, resourceType: ResourceType) {
      return sharesRepository.findAll(resourceId, resourceType);
   },

   async countResourceShares(resourceId: string, resourceType: ResourceType) {
      return sharesRepository.count(resourceId, resourceType);
   },

   async getResourceSummary(resourceId: string, resourceType: ResourceType) {
      const count = await sharesRepository.count(resourceId, resourceType);
      return { count };
   },

   async deleteResourceShares(resourceId: string, resourceType: ResourceType) {
      return sharesRepository.deleteMany(resourceId, resourceType);
   },
};
