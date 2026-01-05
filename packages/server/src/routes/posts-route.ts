import { Router } from 'express';
import { postController } from '../controllers/posts-controller';
import { Authorize } from '../middleware/auth-middleware';

const postsRouter = Router();

postsRouter.post('/', Authorize(), postController.createPost);

postsRouter.get('/', postController.getPostsFeed);

postsRouter.get('/:id', Authorize(), postController.getPostById);

postsRouter.put('/:id', Authorize(), postController.updatePost);

postsRouter.delete('/:id', Authorize(), postController.deletePost);

export default postsRouter;
