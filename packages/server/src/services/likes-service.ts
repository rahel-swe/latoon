// service/likesService.ts
import type { ResourceType } from '@contracts/shared/types/resource-type';
import { getRequestContext } from '../context/request-context';
import { BadRequestError } from '../errors/bad-request-error';
import { likesRepository } from '../repositories/likes-repository';

function requireUserId() {
   const ctx = getRequestContext();
   if (!ctx.user?.id) throw new BadRequestError('User id required');
   return ctx.user.id;
}

export const likesService = {
   async likeResource(resourceId: string, resourceType: ResourceType) {
      const userId = requireUserId();

      const result = await likesRepository.upsert(
         userId,
         resourceId,
         resourceType
      );
      const likes = await likesRepository.findAll(resourceId, resourceType);

      return { result, likes };
   },

   async unlikeResource(resourceId: string, resourceType: ResourceType) {
      const userId = requireUserId();

      const result = await likesRepository.delete(
         userId,
         resourceId,
         resourceType
      );
      const likes = await likesRepository.findAll(resourceId, resourceType);

      return { result, likes };
   },

   async getResourceLikes(resourceId: string, resourceType: ResourceType) {
      return likesRepository.findAll(resourceId, resourceType);
   },

   async countResourceLikes(resourceId: string, resourceType: ResourceType) {
      return likesRepository.count(resourceId, resourceType);
   },

   async findHasUserLiked(resourceId: string, resourceType: ResourceType) {
      const userId = getRequestContext().user?.id;
      return Boolean(
         await likesRepository.exists(userId, resourceId, resourceType)
      );
   },

   async getResourceLikesSummary(
      resourceId: string,
      resourceType: ResourceType
   ) {
      const count = await likesRepository.count(resourceId, resourceType);
      const hasUserLiked = await this.findHasUserLiked(
         resourceId,
         resourceType
      );

      return { count, hasUserLiked };
   },

   async deleteResourceLikes(resourceId: string, resourceType: ResourceType) {
      return likesRepository.deleteMany(resourceId, resourceType);
   },
};
