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
    locationUrl: z
      .string()
      .optional()
      .refine((val) => !val || validateMapUrl(val), {
        message: 'Must be a valid map URL or empty',
      }),
    reward: z.coerce.number().min(0, 'Can’t be negative').optional(),
    media: z
      .array(
        z.object({
          url: z.string(),
          key: z.string(),
          type: z.enum(['image', 'video', 'audio', 'document', 'unknown']),
          status: z.enum(['preview', 'uploading', 'uploaded', 'failed']),
        })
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
    }
  );
