import { Router } from 'express';
import { postsController } from '../controllers/posts-controller';
import { authorize } from '../middleware/auth-middleware';

const postsRouter = Router();

// public feeds
postsRouter.get(
   '/',
   authorize({ allowAnonymous: true }),
   postsController.getPostsFeed
);
postsRouter.get(
   '/events',
   authorize({ allowAnonymous: true }),
   postsController.getEvents
);

// single post
postsRouter.get(
   '/:id',
   authorize({ allowAnonymous: true }),
   postsController.getPostById
);

// post CRUD (auth + ownership)
postsRouter.post('/', authorize(), postsController.createPost);
postsRouter.put('/:id', authorize(), postsController.updatePost);
postsRouter.delete('/:id', authorize(), postsController.deletePost);

export default postsRouter;
