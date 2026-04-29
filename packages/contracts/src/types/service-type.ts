import z from 'zod';
import type {
   AppFile,
   Author,
   Location,
   VerificationStatus,
} from './entities-type';
import { serviceCategoryEnum, serviceSchema } from '../schemas/service-schema';

export const serviceErrorKeys = {
   nameRequired: 'ServiceForm.errors.name.required',
   nameMin: 'ServiceForm.errors.name.min',
   categoryInvalid: 'ServiceForm.errors.category.invalid',
   addressRequired: 'ServiceForm.errors.address.required',
   descriptionMin: 'ServiceForm.errors.description.min',
   emailInvalid: 'ServiceForm.errors.contact.email.invalid',
} as const;

export type ServiceErrorKeys =
   (typeof serviceErrorKeys)[keyof typeof serviceErrorKeys];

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
   };
   social?: {
      first?: string;
      second?: string;
      third?: string;
      fourth?: string;
   };
   createdAt: Date;
   updatedAt: Date;
};

export type ServiceFormType = z.infer<typeof serviceSchema>;
