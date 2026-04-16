import z from 'zod';

export const commentSchema = z.object({
   content: z.string().min(1),
   postId: z.string(),
   parentId: z.string().optional(),
});
