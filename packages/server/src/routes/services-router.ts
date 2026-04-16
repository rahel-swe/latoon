import { Router } from 'express';
import { servicesController } from '../controllers/services-controller';
import { authorize } from '../middleware/auth-middleware';

const servicesRouter = Router();

// public feed
servicesRouter.get(
   '/',
   authorize({ allowAnonymous: true }),
   servicesController.getServices
);

// single service
servicesRouter.get(
   '/:id',
   authorize({ allowAnonymous: true }),
   servicesController.getServiceById
);

// CRUD (auth + ownership)
servicesRouter.post('/', authorize(), servicesController.createService);
servicesRouter.put('/:id', authorize(), servicesController.updateService);
servicesRouter.delete('/:id', authorize(), servicesController.deleteService);

export default servicesRouter;
