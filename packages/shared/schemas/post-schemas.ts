import z from 'zod';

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
    author: z.string().optional(),
    content: z.string().optional(),
    locationUrl: z.string().nullable().optional(),
    reward: z.number().nullable().optional(),
    media: z
      .array(
        z.object({
          url: z.string(),
          key: z.string(),
          type: z.enum(['image', 'video', 'audio', 'document', 'unknown']),
          status: z.enum(['preview', 'uploading', 'uploaded', 'failed']),
        })
      )
      .nullable()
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

export type PostFormType = z.infer<typeof postSchema>;
