import { Router } from "express";
// import { commentController } from "../controllers/comment-controller";
import { Authorize } from "../middleware/auth-middleware";

const commentsRouter = Router();

// create comment on post
// commentsRouter.post(
//   "/posts/:postId/comments",
//   Authorize(),
//   commentController.createComment,
// );

// // get comments for post
// commentsRouter.get(
//   "/posts/:postId/comments",
//   commentController.getPostComments,
// );

// // update comment
// commentsRouter.put(
//   "/comments/:commentId",
//   Authorize(),
//   commentController.updateComment,
// );

// // delete comment
// commentsRouter.delete(
//   "/comments/:commentId",
//   Authorize(),
//   commentController.deleteComment,
// );

export default commentsRouter;
