import z from 'zod';
import { postBaseSchema } from './post-fields-schema';

export const postSchema = postBaseSchema.superRefine((data, ctx) => {
   const hasContent = !!data.content?.trim();
   const hasMedia = !!data.media?.length;

   if (!hasContent && !hasMedia)
      ctx.addIssue({
         code: 'custom',
         message: 'Post must have either content or media',
         path: ['content'],
      });

   if (data.event) {
      if (!data.type) {
         ctx.addIssue({
            code: 'custom',
            message: 'Type is required for event posts',
            path: ['type'],
         });
      }

      if (!data.location) {
         ctx.addIssue({
            code: 'custom',
            message: 'Location is required for event posts',
            path: ['location'],
         });
      }
   }
});
