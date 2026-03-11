import { Router } from "express";
import { saveController } from "../controllers/save-controller";
import { Authorize } from "../middleware/auth-middleware";

const savesRouter = Router();

/**
 * Save a resource (idempotent)
 * :type = post | event | ...
 * :id = resource ID
 */

savesRouter.post("/:type/:id", Authorize(), saveController.saveResource);

savesRouter.delete("/:type/:id", Authorize(), saveController.unsaveResource);

savesRouter.get("/:type/:id", Authorize(), saveController.getResourceSaves);

// savesRouter.get("/users/me", Authorize(), saveController.getAllMySaves);

export default savesRouter;
