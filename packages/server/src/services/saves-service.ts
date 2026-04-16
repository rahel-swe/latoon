import type { ResourceType } from '@contracts/shared/types/resource-type';
import { getRequestContext } from '../context/request-context';
import { BadRequestError } from '../errors/bad-request-error';
import { savesRepository } from '../repositories/saves-repository';

function requireUserId() {
   const ctx = getRequestContext();
   if (!ctx.user?.id) throw new BadRequestError('User id required');
   return ctx.user.id;
}

export const savesService = {
   async saveResource(resourceId: string, resourceType: ResourceType) {
      const userId = requireUserId();

      const result = await savesRepository.upsert(
         userId,
         resourceId,
         resourceType
      );
      const saves = await savesRepository.findAll(resourceId, resourceType);

      return { result, saves };
   },

   async unsaveResource(resourceId: string, resourceType: ResourceType) {
      const userId = requireUserId();

      const result = await savesRepository.delete(
         userId,
         resourceId,
         resourceType
      );
      const saves = await savesRepository.findAll(resourceId, resourceType);

      return { result, saves };
   },

   async getResourceSaves(resourceId: string, resourceType: ResourceType) {
      return savesRepository.findAll(resourceId, resourceType);
   },

   async countResourceSaves(resourceId: string, resourceType: ResourceType) {
      return savesRepository.count(resourceId, resourceType);
   },

   async findHasUserSaved(resourceId: string, resourceType: ResourceType) {
      const userId = getRequestContext().user?.id;
      return Boolean(
         await savesRepository.exists(userId, resourceId, resourceType)
      );
   },

   async getResourceSummary(resourceId: string, resourceType: ResourceType) {
      const count = await savesRepository.count(resourceId, resourceType);
      const hasUserSaved = await this.findHasUserSaved(
         resourceId,
         resourceType
      );

      return { count, hasUserSaved };
   },

   async deleteResourceSaves(resourceId: string, resourceType: ResourceType) {
      return savesRepository.deleteMany(resourceId, resourceType);
   },
};
