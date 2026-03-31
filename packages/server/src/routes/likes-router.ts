import { Router } from "express";
import { likeController } from "../controllers/like-controller";
import { authorize } from "../middleware/auth-middleware";

const likesRouter = Router();

/**
 * Like a resource (idempotent)
 * :type = post | comment | event | ...
 * :id = resource ID
 */
likesRouter.post("/:type/:id", authorize(), likeController.likeResource);

likesRouter.delete("/:type/:id", authorize(), likeController.unlikeResource);

likesRouter.get(
  "/:type/:id/engage",
  authorize(),
  likeController.getPostLikesEngage,
);

likesRouter.get("/:type/:id", likeController.getResourceLikes);

export default likesRouter;
