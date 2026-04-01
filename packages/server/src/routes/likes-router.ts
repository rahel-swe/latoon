import { Router } from "express";
import { likeController } from "../controllers/like-controller";
import { authorize } from "../middleware/auth-middleware";

const likesRouter = Router();

likesRouter.post("/:type/:id", authorize(), likeController.likeResource);

likesRouter.delete("/:type/:id", authorize(), likeController.unlikeResource);

likesRouter.get(
  "/:type/:id/engage",
  authorize({ allowAnonymous: true }),
  likeController.getResourceLikesEngage,
);

likesRouter.get(
  "/:type/:id",
  authorize({ allowAnonymous: true }),
  likeController.getResourceLikes,
);

export default likesRouter;
