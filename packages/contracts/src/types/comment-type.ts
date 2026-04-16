import type z from 'zod';
import type { commentSchema } from '../schemas/comment-schema';
import type { Author } from './entities-type';

export type Comment = {
   _id: string;
   postId: string;
   parentId?: string;
   author: Author;
   content: string;
   createdAt: Date;
};

export type CommentFormType = z.infer<typeof commentSchema>;
