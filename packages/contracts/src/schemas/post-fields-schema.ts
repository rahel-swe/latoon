import z from 'zod';
import { locationSchema, fileSchema } from './entities-schema';

export const eventTypeEnum = [
   'traffic',
   'announcement',
   'news',
   'event',
   'service_update',
   'safety_notice',
   'question',
   'offer_help',
   'market',
   'community_report',
   'info',
] as const;

export const eventStatusEnum = ['active', 'resolved', 'archived'];

export const eventTypeSchema = z.enum(eventTypeEnum);

export const eventStatusSchema = z.enum(eventStatusEnum);

export const postBaseSchema = z.object({
   event: z.boolean(),
   type: eventTypeSchema.optional(),
   content: z.string().optional(),
   location: locationSchema.optional().nullable(),
   media: z.array(fileSchema).optional(),
   status: eventStatusSchema.optional(),
});
