import z from 'zod';

export const postSchema = z
  .object({
    type: z.enum([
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
    ]),
    author: z.string(),
    content: z.string().optional(),
    location: z
      .object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
      })
      .optional(),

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
    status: z.enum(['active', 'resolved', 'archived']),
  })
  .refine(
    (data) => {
      return !!(data.content?.trim() || (data.media && data.media.length > 0));
    },
    {
      message: 'Post must have either content or media',
      path: ['media'],
    },
  );
