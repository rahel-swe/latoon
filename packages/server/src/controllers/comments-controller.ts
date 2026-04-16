import { commentsService } from '../services/comments-service';
import { asyncHandler } from '../utils/async-handler';

export const commentsController = {
   createComment: asyncHandler(async (req, res) => {
      const { postId, parentId, content } = req.body;

      const comment = await commentsService.createComment({
         postId,
         parentId,
         content,
      });

      return res.status(201).json({
         success: true,
         message: 'Comment created',
         data: comment,
      });
   }),

   getPostComments: asyncHandler(async (req, res) => {
      const id = req.params.postId as string;

      const { comments, hasNextPage, nextCursor } =
         await commentsService.getPostComments(id, req.query);

      return res.json({
         success: true,
         data: comments,
         pagination: {
            nextCursor,
            hasNextPage,
         },
      });
   }),

   getPostCommentsSummary: asyncHandler(async (req, res) => {
      const id = req.params.postId as string;
      const parentId = req.query.parentId as string | null;

      const { count, hasUserCommented } =
         await commentsService.getPostCommentsSummary(id, parentId);

      return res.json({
         success: true,
         data: {
            count,
            hasUserCommented,
         },
      });
   }),

   getReplies: asyncHandler(async (req, res) => {
      const id = req.params.parentId as string;

      const replies = await commentsService.getReplies(id);

      res.json({
         success: true,
         data: replies,
      });
   }),

   updateComment: asyncHandler(async (req, res) => {
      const id = req.params.commentId as string;
      const { content } = req.body;

      const comment = await commentsService.updateComment(id, content);

      res.json({
         success: true,
         message: 'Comment updated',
         data: comment,
      });
   }),

   deleteComment: asyncHandler(async (req, res) => {
      const id = req.params.commentId as string;

      await commentsService.deleteComment(id);

      res.json({
         success: true,
         message: 'Comment deleted',
         data: null,
      });
   }),
};
