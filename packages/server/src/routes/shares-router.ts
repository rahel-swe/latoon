import { Router } from "express";
import { shareController } from "../controllers/share-controller";
import { authorize } from "../middleware/auth-middleware";

const sharesRouter = Router();

sharesRouter.post("/:type/:id", authorize(), shareController.shareResource);

sharesRouter.delete("/:type/:id", authorize(), shareController.unshareResource);

sharesRouter.get(
  "/:type/:id",
  authorize({
    allowAnonymous: true,
  }),
  shareController.getResourceShares,
);

sharesRouter.get(
  "/:type/:id/summary",
  authorize({ allowAnonymous: true }),
  shareController.getResourceSharesSummary,
);

export default sharesRouter;
