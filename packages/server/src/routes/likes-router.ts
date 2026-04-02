import { Router } from "express";
import { likeController } from "../controllers/like-controller";
import { authorize } from "../middleware/auth-middleware";

const likesRouter = Router();

likesRouter.post("/:type/:id", authorize(), likeController.likeResource);

likesRouter.delete("/:type/:id", authorize(), likeController.unlikeResource);

likesRouter.get(
  "/:type/:id/summary",
  authorize({ allowAnonymous: true }),
  likeController.getResourceLikesSummary,
);

likesRouter.get(
  "/:type/:id",
  authorize({ allowAnonymous: true }),
  likeController.getResourceLikes,
);

export default likesRouter;
