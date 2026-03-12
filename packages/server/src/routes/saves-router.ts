import { Router } from "express";
import { saveController } from "../controllers/save-controller";
import { authorize } from "../middleware/auth-middleware";

const savesRouter = Router();

/**
 * Save a resource (idempotent)
 * :type = post | event | ...
 * :id = resource ID
 */

savesRouter.post("/:type/:id", authorize(), saveController.saveResource);

savesRouter.delete("/:type/:id", authorize(), saveController.unsaveResource);

savesRouter.get("/:type/:id", authorize(), saveController.getResourceSaves);

// savesRouter.get("/users/me", authorize(), saveController.getAllMySaves);

export default savesRouter;
