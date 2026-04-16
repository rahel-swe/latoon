import type z from 'zod';
import type { shareChannelSchema } from '../schemas/interaction-schema';
import type { Author } from './entities-type';
import type { ResourceType } from './resource-type';

export type Like = {
   _id: string;
   resourceId: string;
   resourceType: ResourceType;
   user: { _id: string; image?: string; name: string };
};

export type ShareChannel = z.infer<typeof shareChannelSchema>;

export type Share = {
   _id: string;
   resourceId: string;
   resourceType: ResourceType;
   user: Author;
   channel: ShareChannel;
   createdAt: Date;
};

export type Save = {
   _id: string;
   resourceId: string;
   resourceType: ResourceType;
   user: Author;
};
