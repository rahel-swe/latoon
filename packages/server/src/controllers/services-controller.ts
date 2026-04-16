import { serviceSchema } from '@contracts/shared/schemas/service-schema';
import type { DateRange } from '@contracts/shared/types/entities-type';
import type { ServiceCategoryType } from '@contracts/shared/types/service-type';
import { BadRequestError } from '../errors/bad-request-error';
import { asyncHandler } from '../utils/async-handler';
import { servicesService } from '../services/services-service';

export type ServiceFilterQuery = {
   category?: ServiceCategoryType;
   author?: string;
   search?: string;
   cursor?: string;
   limit?: number;
   dateRange?: DateRange;
};

export const servicesController = {
   createService: asyncHandler(async (req, res) => {
      const result = serviceSchema.safeParse(req.body);

      if (!result.success) {
         throw new BadRequestError(result.error.message);
      }

      const service = await servicesService.createService(result.data);

      res.status(201).json({
         success: true,
         message: 'Service created successfully',
         data: service,
      });
   }),

   getServices: asyncHandler(async (req, res) => {
      const data = req.query as ServiceFilterQuery;

      const { services, nextCursor } = await servicesService.getServices(data);

      res.json({
         success: true,
         data: services,
         pagination: {
            nextCursor,
            hasNextPage: !!nextCursor,
         },
      });
   }),

   getServiceById: asyncHandler(async (req, res) => {
      const service = await servicesService.findServiceById(
         req.params.id as string
      );

      res.json({
         success: true,
         data: service,
      });
   }),

   updateService: asyncHandler(async (req, res) => {
      const service = await servicesService.updateService(
         req.params.id as string,
         req.body
      );

      res.json({
         success: true,
         message: 'Service updated successfully',
         data: service,
      });
   }),

   deleteService: asyncHandler(async (req, res) => {
      const serviceId = req.params.id as string;

      await servicesService.deleteService(serviceId);

      res.json({
         success: true,
         message: 'Service deleted successfully',
      });
   }),
};
