import { Router } from "express";
import { authorize } from "../middleware/auth-middleware";
import { commentsController } from "../controllers/comments-controller";

const commentsRouter = Router();

commentsRouter.post("/", authorize(), commentsController.createComment);

commentsRouter.get("/:postId", commentsController.getPostComments);

commentsRouter.get(
  "/:postId/engage",
  authorize(),
  commentsController.getPostCommentsEngage,
);

commentsRouter.get("/replies/:parentId", commentsController.getReplies);

commentsRouter.put(
  "/:commentId",
  authorize(),
  commentsController.updateComment,
);

commentsRouter.delete(
  "/:commentId",
  authorize(),
  commentsController.deleteComment,
);

export default commentsRouter;
