import { postBaseSchema } from './post-fields-schema';
import { postErrorKeys } from '../types/post-type';

export const postSchema = postBaseSchema.superRefine((data, ctx) => {
   const hasContent = !!data.content?.trim();
   const hasMedia = !!data.media?.length;

   if (!hasContent && !hasMedia) {
      ctx.addIssue({
         code: 'custom',
         message: postErrorKeys.contentOrMediaRequired,
         path: ['content'],
      });
   }

   if (data.event) {
      if (!data.type) {
         ctx.addIssue({
            code: 'custom',
            message: postErrorKeys.eventTypeRequired,
            path: ['type'],
         });
      }

      if (!data.location) {
         ctx.addIssue({
            code: 'custom',
            message: postErrorKeys.eventLocationRequired,
            path: ['location'],
         });
      }
   }
});
