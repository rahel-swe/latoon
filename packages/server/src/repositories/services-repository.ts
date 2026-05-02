import type { ServiceFormType } from '@contracts/shared/types/service-type';
import { ServiceModel } from '../models/service-model';
import { buildMongoUpdate } from '../utils/mongo/build-mongo-update';

export const servicesRepository = {
   async createService(data: ServiceFormType, author: string) {
      return ServiceModel.create({
         ...data,
         author,
      });
   },

   async getServices(
      filter: Record<string, any>,
      projection: Record<string, any>,
      sort: Record<string, any>,
      limit: number
   ) {
      return ServiceModel.find(filter, projection)
         .sort(sort)
         .limit(limit + 1)
         .populate('author', 'name image')
         .lean();
   },

   async findServiceById(id: string) {
      return ServiceModel.findById(id).populate('author', 'name image').lean();
   },

   async updateService(id: string, data: Partial<ServiceFormType>) {
      const { $set, $unset } = buildMongoUpdate(data);

      const update = {
         ...(Object.keys($set).length && { $set }),
         ...(Object.keys($unset).length && { $unset }),
      };

      return ServiceModel.findByIdAndUpdate(id, update, {
         returnDocument: 'after',
         runValidators: true,
      }).lean();
   },

   async deleteService(id: string) {
      return ServiceModel.findByIdAndDelete(id);
   },
};
