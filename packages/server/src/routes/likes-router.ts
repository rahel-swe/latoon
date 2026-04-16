import { Router } from 'express';
import { likesController } from '../controllers/likes-controller';
import { authorize } from '../middleware/auth-middleware';

const likesRouter = Router();

likesRouter.post('/:type/:id', authorize(), likesController.likeResource);

likesRouter.delete('/:type/:id', authorize(), likesController.unlikeResource);

likesRouter.get(
   '/:type/:id/summary',
   authorize({ allowAnonymous: true }),
   likesController.getResourceLikesSummary
);

likesRouter.get(
   '/:type/:id',
   authorize({ allowAnonymous: true }),
   likesController.getResourceLikes
);

export default likesRouter;
