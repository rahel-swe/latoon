import type { ResourceType } from '@contracts/shared/types/resource-type';
import { BadRequestError } from '../errors/bad-request-error';
import { likesService } from '../services/likes-service';
import { asyncHandler } from '../utils/async-handler';

type LikeParams = { id?: string; type?: ResourceType };

export const likesController = {
   likeResource: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type are required');

      const { likes } = await likesService.likeResource(
         resourceId,
         resourceType
      );
      const { count, hasUserLiked } =
         await likesService.getResourceLikesSummary(resourceId, resourceType);

      res.status(201).json({
         success: true,
         message: 'Resource liked',
         data: {
            likes,
            count,
            hasUserLiked,
         },
      });
   }),

   getResourceLikesSummary: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type are required');

      const { count, hasUserLiked } =
         await likesService.getResourceLikesSummary(resourceId, resourceType);

      return res.json({
         success: true,
         data: {
            count,
            hasUserLiked,
         },
      });
   }),

   unlikeResource: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type are required');

      const { likes } = await likesService.unlikeResource(
         resourceId,
         resourceType
      );
      const { count, hasUserLiked } =
         await likesService.getResourceLikesSummary(resourceId, resourceType);

      res.json({
         success: true,
         message: 'Resource unliked',
         data: {
            likes,
            count,
            hasUserLiked,
         },
      });
   }),

   getResourceLikes: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type are required');

      const likes = await likesService.getResourceLikes(
         resourceId,
         resourceType
      );
      const { count, hasUserLiked } =
         await likesService.getResourceLikesSummary(resourceId, resourceType);

      res.json({
         success: true,
         message: 'All likes base on resource id and type',
         data: {
            likes,
            count,
            hasUserLiked,
         },
      });
   }),
};
