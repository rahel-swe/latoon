import { z } from 'zod';

export const postSchema = z
  .object({
    type: z
      .enum([
        'lost',
        'found',
        'notice',
        'help_request',
        'help_offer',
        'emergency',
        'news',
      ])
      .optional(),
    author: z.string().optional(),
    content: z.string().optional(),
    locationUrl: z.string().optional().nullable(),
    compensation: z.coerce.number().optional().nullable(),
    media: z
      .array(
        z.object({
          url: z.string(),
          key: z.string(),
          type: z.enum(['image', 'video', 'audio', 'document', 'unknown']),
        })
      )
      .optional()
      .nullable(),
    category: z
      .enum([
        'documents',
        'electronics',
        'money',
        'people',
        'animals',
        'vehicles',
        'other',
      ])
      .optional(),
    status: z.enum(['open', 'resolved', 'active']).optional(),
  })
  .refine(
    (data) => {
      // must have content OR media
      return !!(data.content?.trim() || (data.media && data.media.length > 0));
    },
    {
      message: 'Post must have either content or media',
      path: ['content'],
    }
  );

export type PostFormValues = z.infer<typeof postSchema>;
