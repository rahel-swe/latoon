import z from 'zod';

export const channelEnum = [
   'copy_link',
   'twitter',
   'facebook',
   'linkedin',
   'email',
   'whatsapp',
];

export const shareChannelSchema = z.enum(channelEnum);
