import type { ResourceType } from '@contracts/shared/types/resource-type';
import type { ShareChannel } from '@contracts/shared/types/interaction-type';
import { BadRequestError } from '../errors/bad-request-error';
import { sharesService } from '../services/shares-service';
import { asyncHandler } from '../utils/async-handler';

type ShareParams = { id?: string; type?: ResourceType };
type ShareBody = { channel?: ShareChannel };

export const shareController = {
   shareResource: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as ShareParams;
      const { channel } = req.body as ShareBody;

      if (!resourceId || !resourceType || !channel)
         throw new BadRequestError('Resource id, type and channel required');

      const { count } = await sharesService.shareResource(
         resourceId,
         resourceType,
         channel
      );

      res.status(201).json({
         success: true,
         message: 'Resource shared',
         data: {
            count,
         },
      });
   }),

   getResourceShares: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as ShareParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type required');

      const shares = await sharesService.getResourceShares(
         resourceId,
         resourceType
      );
      const { count } = await sharesService.getResourceSummary(
         resourceId,
         resourceType
      );

      res.json({
         success: true,
         message: 'All shares base on resource id and type',
         data: {
            shares,
            count,
         },
      });
   }),

   getResourceSharesSummary: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as ShareParams;

      if (!resourceId || !resourceType)
         throw new BadRequestError('Resource id and type are required');

      const { count } = await sharesService.getResourceSummary(
         resourceId,
         resourceType
      );

      return res.json({
         success: true,
         data: {
            count,
         },
      });
   }),
};
