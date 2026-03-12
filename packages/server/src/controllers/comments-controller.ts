// import type { Response } from "express";
// import { CommentService } from "../services/comment-service";
// import type { AuthenticatedRequest } from "../middleware/auth-middleware";

// export const CommentController = {
//   async create(req: AuthenticatedRequest, res: Response) {
//     try {
//       const userId = req.user?.id;

//       const { postId, parentId, content } = req.body;

//       const comment = await CommentService.createComment({
//         postId,
//         parentId,
//         author: userId,
//         content,
//       });

//       return res.status(201).json({
//         success: true,
//         message: "Comment created",
//         data: comment,
//       });
//     } catch (error: any) {
//       return res.status(400).json({
//         success: false,
//         message: error.message,
//         data: null,
//       });
//     }
//   },

//   async getPostComments(req: Request, res: Response) {
//     try {
//       const { postId } = req.params;

//       const result = await CommentService.getPostComments(postId, req.query);

//       return res.json({
//         success: true,
//         data: result,
//       });
//     } catch (error: any) {
//       return res.status(400).json({
//         success: false,
//         message: error.message,
//         data: null,
//       });
//     }
//   },

//   async getReplies(req: Request, res: Response) {
//     try {
//       const { parentId } = req.params;

//       const replies = await CommentService.getReplies(parentId);

//       return res.json({
//         success: true,
//         data: replies,
//       });
//     } catch (error: any) {
//       return res.status(400).json({
//         success: false,
//         message: error.message,
//         data: null,
//       });
//     }
//   },

//   async update(req: Request, res: Response) {
//     try {
//       const userId = req.user.id;
//       const { id } = req.params;
//       const { content } = req.body;

//       const comment = await CommentService.updateComment(id, userId, content);

//       return res.json({
//         success: true,
//         message: "Comment updated",
//         data: comment,
//       });
//     } catch (error: any) {
//       return res.status(403).json({
//         success: false,
//         message: error.message,
//         data: null,
//       });
//     }
//   },

//   async delete(req: Request, res: Response) {
//     try {
//       const userId = req.user.id;
//       const { id } = req.params;

//       await CommentService.deleteComment(id, userId);

//       return res.json({
//         success: true,
//         message: "Comment deleted",
//         data: null,
//       });
//     } catch (error: any) {
//       return res.status(403).json({
//         success: false,
//         message: error.message,
//         data: null,
//       });
//     }
//   },
// };
