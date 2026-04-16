import { Router } from 'express';
import { saveController } from '../controllers/save-controller';
import { authorize } from '../middleware/auth-middleware';

const savesRouter = Router();

savesRouter.post('/:type/:id', authorize(), saveController.saveResource);

savesRouter.delete('/:type/:id', authorize(), saveController.unsaveResource);

savesRouter.get(
   '/:type/:id',
   authorize({
      allowAnonymous: true,
   }),
   saveController.getResourceSaves
);

savesRouter.get(
   '/:type/:id/summary',
   authorize({ allowAnonymous: true }),
   saveController.getResourceSavesSummary
);

// savesRouter.get("/users/me", authorize(), saveController.getAllMySaves);

export default savesRouter;
