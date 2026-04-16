import z from 'zod';

export const resourceTypeSchema = z.enum([
   'post',
   'comment',
   'reply',
   'document',
   'service',
   'help',
   'event',
   'item',
   'media',
   'user',
   'message',
   'notification',
]);
