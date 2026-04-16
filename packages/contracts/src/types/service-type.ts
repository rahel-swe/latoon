import z from 'zod';
import type {
   AppFile,
   Author,
   Location,
   VerificationStatus,
} from './entities-type';
import { serviceCategoryEnum, serviceSchema } from '../schemas/service-schema';

export type ServiceCategoryType = (typeof serviceCategoryEnum)[number];

export type Service = {
   _id: string;
   name: string;
   description: string;
   category: ServiceCategoryType;
   address: string;
   thumbnail?: AppFile;
   coverageArea?: string;
   author: Author;
   location?: Location;
   availability?: string;
   verificationStatus: VerificationStatus;
   contact: {
      phone?: string;
      email?: string;
      website?: string;
      social?: {
         linkedin?: string;
         facebook?: string;
         twitter?: string;
         telegram?: string;
         whatsapp?: string;
      };
   };
   createdAt: Date;
   updatedAt: Date;
};

export type ServiceFormType = z.infer<typeof serviceSchema>;
