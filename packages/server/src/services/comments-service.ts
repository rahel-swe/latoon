import type { CommentFormType } from '@contracts/shared/types/comment-type';
import { getRequestContext } from '../context/request-context';
import { AppError } from '../errors/app-error';
import { BadRequestError } from '../errors/bad-request-error';
import { ForbiddenError } from '../errors/forbidden-error';
import { NotFoundError } from '../errors/not-found-error';
import { commentsRepository } from '../repositories/comments-repository';
import { likesService } from './likes-service';

export const commentsService = {
   async createComment(payload: CommentFormType) {
      const ctx = getRequestContext();

      if (!ctx.user?.id) throw new BadRequestError('User id required');

      const comment = await commentsRepository.create(payload, ctx.user.id);

      return comment;
   },

   async getPostComments(postId: string, query: any) {
      const { cursor, limit = 10, sort = 'desc' } = query;

      const filter: Record<string, any> = {
         postId,
         parentId: null,
      };

      if (cursor) {
         filter.createdAt = {
            [sort === 'desc' ? '$lt' : '$gt']: new Date(cursor),
         };
      }

      const sortQuery = {
         createdAt: sort === 'asc' ? 1 : -1,
      };

      const comments = await commentsRepository.findPostComments(
         filter,
         sortQuery,
         limit + 1
      );

      const hasNextPage = comments.length > limit;

      const commentsData = hasNextPage ? comments.slice(0, limit) : comments;

      const nextCursor = hasNextPage
         ? commentsData[commentsData.length - 1]?.createdAt.toISOString()
         : null;

      return {
         comments: commentsData,
         nextCursor,
         hasNextPage,
      };
   },

   async getPostCommentsSummary(postId: string, parentId: string | null) {
      const ctx = getRequestContext();

      const hasUserCommented = await commentsRepository.findHasUserCommented(
         postId,
         parentId,
         ctx.user?.id
      );
      const count = await commentsRepository.countPostComments(
         postId,
         parentId
      );

      return {
         count,
         hasUserCommented: Boolean(hasUserCommented),
      };
   },

   async getReplies(parentId: string) {
      return commentsRepository.findReplies(parentId);
   },

   async updateComment(id: string, content: string) {
      const ctx = getRequestContext();
      const userId = ctx.user?.id;

      if (!userId) throw new BadRequestError('User id required');

      const comment = await commentsRepository.findById(id);

      if (!comment) throw new NotFoundError('Comment not found');

      if (comment.author.toString() !== userId)
         throw new ForbiddenError('Not allowed to edit this comment');

      commentsRepository.updateComment(id, { content });
   },

   async deleteComment(id: string) {
      const ctx = getRequestContext();
      const userId = ctx.user?.id;

      if (!userId) throw new BadRequestError('User id required');

      const comment = await commentsRepository.findById(id);

      if (!comment) throw new NotFoundError('Comment not found');

      if (comment.author.toString() !== userId)
         throw new ForbiddenError('Not allowed to delete this comment');

      const deleted = await Promise.all([
         commentsRepository.deleteOneComment(id),
         likesService.deleteResourceLikes(id, 'comment'),
         commentsRepository.deleteReplies(id),
      ]);

      if (!deleted) throw new AppError('Failed to delete comment', 500);
   },
};
