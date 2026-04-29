import { z } from 'zod';
import { fileSchema, locationSchema } from './entities-schema';
import { serviceErrorKeys } from '../types/service-type';

export const serviceCategoryEnum = [
   'school',
   'university',
   'police-office',
   'fire-department',
   'hospital',
   'government-office',
   'library',
   'transportation',
   'utility-service',
   'emergency-hotline',
   'health-center',
   'sports-center',
   'education-center',
   'other',
] as const;

export const serviceCategorySchema = z.enum(serviceCategoryEnum, {
   message: serviceErrorKeys.categoryInvalid,
});

const optionalTextSchema = z.string().trim().optional().nullable();

export const serviceSchema = z.object({
   name: z
      .string()
      .trim()
      .min(1, { message: serviceErrorKeys.nameRequired })
      .min(2, { message: serviceErrorKeys.nameMin }),

   category: serviceCategorySchema,

   address: z
      .string()
      .trim()
      .min(1, { message: serviceErrorKeys.addressRequired }),

   location: locationSchema.optional(),

   thumbnail: fileSchema.optional().nullable(),

   description: z
      .string()
      .trim()
      .min(20, { message: serviceErrorKeys.descriptionMin })
      .optional(),

   availability: optionalTextSchema,
   coverageArea: optionalTextSchema,

   contact: z
      .object({
         phone: optionalTextSchema,
         email: z
            .string()
            .trim()
            .email({ message: serviceErrorKeys.emailInvalid })
            .optional()
            .or(z.literal('')),
         website: optionalTextSchema,
      })
      .optional(),

   social: z
      .object({
         first: optionalTextSchema,
         second: optionalTextSchema,
         third: optionalTextSchema,
         fourth: optionalTextSchema,
      })
      .optional(),
});
