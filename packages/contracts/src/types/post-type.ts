import type z from 'zod';
import type { postSchema } from '../schemas/post-schema';
import type {
   eventStatusSchema,
   eventTypeSchema,
} from '../schemas/post-fields-schema';
import type { AppFile, Author, Location } from './entities-type';

export const postErrorKeys = {
   contentOrMediaRequired: 'PostForm.errors.contentOrMediaRequired',
   eventTypeRequired: 'PostForm.errors.eventTypeRequired',
   eventLocationRequired: 'PostForm.errors.eventLocationRequired',
} as const;

export type PostErrorKeys = (typeof postErrorKeys)[keyof typeof postErrorKeys];

export type EventType = z.infer<typeof eventTypeSchema>;

export type EventStatus = z.infer<typeof eventStatusSchema>;

export type Post = {
   _id: string;
   event: boolean;
   type?: EventType;
   content?: string | any;
   media?: AppFile[];
   author: Author;
   location: Location;
   status?: EventStatus;
   verified: boolean;
   startDate: Date;
   endDate?: Date;
   createdAt: Date;
   updatedAt: Date;
};

export type PostFormType = z.infer<typeof postSchema>;
