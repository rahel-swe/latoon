import type { ServiceFormType } from '@contracts/shared/types/service-type';
import { ServiceModel } from '../models/service-model';
import { normalizeServiceInput } from '../utils/normalize-service-payload';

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
      return ServiceModel.findById(id).lean();
   },

   async updateService(id: string, data: Partial<ServiceFormType>) {
      const normalized = normalizeServiceInput(data);

      const $set: Record<string, any> = {};
      const $unset: Record<string, any> = {};

      for (const [key, value] of Object.entries(normalized)) {
         if (value === null) {
            $unset[key] = '';
         } else if (value !== undefined) {
            $set[key] = value;
         }
      }

      const update: any = {};
      if (Object.keys($set).length) update.$set = $set;
      if (Object.keys($unset).length) update.$unset = $unset;

      return ServiceModel.findByIdAndUpdate(id, update, {
         returnDocument: 'after',
         runValidators: true,
      }).lean();
   },

   async deleteService(id: string) {
      return ServiceModel.findByIdAndDelete(id);
   },
};
