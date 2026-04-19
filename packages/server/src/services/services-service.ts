import type { ServiceFormType } from '@contracts/shared/types/service-type';
import { servicesRepository } from '../repositories/services-repository';
import { getRequestContext } from '../context/request-context';
import { NotFoundError } from '../errors/not-found-error';
import { ForbiddenError } from '../errors/forbidden-error';
import { BadRequestError } from '../errors/bad-request-error';
import type { ServiceFilterQuery } from '../controllers/services-controller';

export const servicesService = {
   async createService(data: ServiceFormType) {
      const ctx = getRequestContext();

      if (!ctx.user?.id) {
         throw new BadRequestError('User id is required');
      }

      return servicesRepository.createService(data, ctx.user.id);
   },

   async getServices(data: ServiceFilterQuery) {
      const { search, cursor, limit = 9 } = data;

      const filter: Record<string, any> = {};

      let projection: Record<string, any> = {};
      let sort: Record<string, any> = { createdAt: -1 };

      if (search) {
         const searchStr = String(search).trim();

         if (searchStr.length < 7) {
            filter.$or = [
               { name: { $regex: searchStr, $options: 'i' } },
               { address: { $regex: searchStr, $options: 'i' } },
               { category: { $regex: searchStr, $options: 'i' } },
            ];
         } else {
            filter.$text = { $search: searchStr };
            projection = { score: { $meta: 'textScore' } };
            sort = { score: { $meta: 'textScore' }, createdAt: -1 };
         }
      }

      if (cursor) {
         filter.createdAt = { $lt: new Date(cursor) };
      }

      const services = await servicesRepository.getServices(
         filter,
         projection,
         sort,
         limit
      );

      const nextCursor =
         services.length > 0
            ? services[services.length - 1]?.createdAt.toISOString()
            : null;

      return {
         services,
         nextCursor,
      };
   },

   async findServiceById(id: string) {
      const service = await servicesRepository.findServiceById(id);

      if (!service) {
         throw new NotFoundError('Service not found');
      }

      return service;
   },

   async updateService(id: string, data: ServiceFormType) {
      const ctx = getRequestContext();

      const service = await servicesRepository.findServiceById(id);

      if (!service) {
         throw new NotFoundError('Service not found');
      }

      if (service.author?._id.toString() !== ctx.user?.id) {
         throw new ForbiddenError('You cannot update this service');
      }

      return servicesRepository.updateService(id, data);
   },

   async deleteService(id: string) {
      const ctx = getRequestContext();

      const service = await servicesRepository.findServiceById(id);

      if (!service) {
         throw new NotFoundError('Service not found');
      }

      if (service.author?._id.toString() !== ctx.user?.id) {
         throw new ForbiddenError('You cannot delete this service');
      }

      return servicesRepository.deleteService(id);
   },
};
