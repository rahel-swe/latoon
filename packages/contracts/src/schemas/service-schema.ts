import z from 'zod';
import {
  fileSchema,
  locationSchema,
  verificationStatusEnum,
} from './entities-schema';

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

export const serviceCategorySchema = z.enum(serviceCategoryEnum);
const optionalContactTextSchema = z.string().trim().optional();

export const serviceSchema = z.object({
  name: z.string().trim(),
  category: serviceCategorySchema,
  address: z.string().trim(),
  location: locationSchema.optional(),
  thumbnail: fileSchema.optional(),
  description: z.string().trim().optional(),
  availability: z.string().trim().optional(),
  coverageArea: z.string().trim().optional(),
  verificationStatus: z.enum(verificationStatusEnum).optional(),
  contact: z
    .object({
      phone: optionalContactTextSchema,
      email: z.union([z.email().trim(), z.literal('')]).optional(),
      website: optionalContactTextSchema,
      social: z
        .object({
          linkedin: optionalContactTextSchema,
          facebook: optionalContactTextSchema,
          twitter: optionalContactTextSchema,
          telegram: optionalContactTextSchema,
          whatsapp: optionalContactTextSchema,
        })
        .optional(),
    })
    .optional(),
});
