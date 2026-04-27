import type { ServiceFormType } from '@contracts/shared/types/service-type';
import { servicesRepository } from '../repositories/services-repository';
import { getRequestContext } from '../context/request-context';
import { NotFoundError } from '../errors/not-found-error';
import { ForbiddenError } from '../errors/forbidden-error';
import { BadRequestError } from '../errors/bad-request-error';
import type { ServiceFilterQuery } from '../controllers/services-controller';
import { buildListQuery } from '../utils/mongo/build-list-query';
import { getNextCursor } from '../utils/mongo/get-next-cursor';

export const servicesService = {
   async createService(data: ServiceFormType) {
      const ctx = getRequestContext();

      if (!ctx.user?.id) {
         throw new BadRequestError('User id is required');
      }

      return servicesRepository.createService(data, ctx.user.id);
   },

   async getServices(data: ServiceFilterQuery) {
      const { filter, projection, sort, limit } = buildListQuery(data, {
         regexFields: ['name', 'address', 'category'],
         useTextSearch: true,
      });

      const services = await servicesRepository.getServices(
         filter,
         projection,
         sort,
         limit
      );

      return {
         services,
         nextCursor: getNextCursor(services),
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
