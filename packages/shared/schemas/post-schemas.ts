import z from 'zod';
import { validateMapUrl } from '../helpers/validate-maps-url';

export const postSchema = z
  .object({
    type: z.enum([
      'lost',
      'found',
      'notice',
      'help_request',
      'help_offer',
      'emergency',
      'news',
    ]),
    author: z.string(),
    content: z.string().optional(),
    location: z
      .object({
        latitude: z
          .number()
          .min(-90, { message: ' Latitude must be between -90 and 90' })
          .max(90, { message: 'Latitude must be between -90 and 90' })
          .optional(),

        longitude: z
          .number()
          .min(-180, { message: 'Longitude must be between -180 and 180' })
          .max(180, { message: 'Longitude must be between -180 and 180' })
          .optional(),
      })
      .optional(),
    reward: z.coerce.number().min(0, 'Can’t be negative').optional(),
    media: z
      .array(
        z.object({
          url: z.string(),
          key: z.string(),
          type: z.enum(['image', 'video', 'audio', 'document', 'unknown']),
          status: z.enum(['preview', 'uploading', 'uploaded', 'failed']),
        }),
      )
      .optional(),
    category: z.enum([
      'documents',
      'electronics',
      'money',
      'people',
      'animals',
      'vehicles',
      'other',
    ]),
    status: z.enum(['open', 'resolved', 'active']).optional(),
  })
  .refine(
    (data) => {
      return !!(data.content?.trim() || (data.media && data.media.length > 0));
    },
    {
      message: 'Post must have either content or media',
      path: ['content'],
    },
  );
