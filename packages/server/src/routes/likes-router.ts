import { Router } from "express";
import { likeController } from "../controllers/like-controller";
import { Authorize } from "../middleware/auth-middleware";

const likesRouter = Router();

/**
 * Like a resource (idempotent)
 * :type = post | comment | event | ...
 * :id = resource ID
 */
likesRouter.post("/:type/:id", Authorize(), likeController.likeResource);

likesRouter.delete("/:type/:id", Authorize(), likeController.unlikeResource);

likesRouter.get("/:type/:id", likeController.getResourceLikes);

export default likesRouter;
