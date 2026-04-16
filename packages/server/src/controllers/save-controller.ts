import type { ResourceType } from '@contracts/shared/types/resource-type';
import { BadRequestError } from '../errors/bad-request-error';
import { savesService } from '../services/saves-service';
import { asyncHandler } from '../utils/async-handler';

type SaveParams = { id?: string; type?: ResourceType };

export const saveController = {
   saveResource: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type required');

      const { saves } = await savesService.saveResource(
         resourceId,
         resourceType
      );
      const { count, hasUserSaved } = await savesService.getResourceSummary(
         resourceId,
         resourceType
      );

      res.status(201).json({
         success: true,
         message: 'Resource saved',
         data: {
            saves,
            count,
            hasUserSaved,
         },
      });
   }),

   unsaveResource: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type required');

      const { saves } = await savesService.unsaveResource(
         resourceId,
         resourceType
      );

      const { count, hasUserSaved } = await savesService.getResourceSummary(
         resourceId,
         resourceType
      );

      res.json({
         success: true,
         message: 'Resource unsaved',
         data: {
            saves,
            count,
            hasUserSaved,
         },
      });
   }),

   getResourceSaves: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type required');

      const saves = await savesService.getResourceSaves(
         resourceId,
         resourceType
      );
      const { count, hasUserSaved } = await savesService.getResourceSummary(
         resourceId,
         resourceType
      );

      res.json({
         success: true,
         message: 'All saves base on resource id and type',
         data: {
            saves,
            count,
            hasUserSaved,
         },
      });
   }),

   getResourceSavesSummary: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type are required');

      const { count, hasUserSaved } = await savesService.getResourceSummary(
         resourceId,
         resourceType
      );

      return res.json({
         success: true,
         data: {
            count,
            hasUserSaved,
         },
      });
   }),
};
