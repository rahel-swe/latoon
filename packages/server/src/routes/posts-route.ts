import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { postController } from '../controllers/post-controller';

const postsRouter = Router();

postsRouter.post('/', protect, postController.createPost);

postsRouter.get('/', postController.getPostsFeed);

postsRouter.get('/:id', postController.getPostById);

postsRouter.put('/:id', protect, postController.updatePost);

postsRouter.delete('/:id', protect, postController.deletePost);

export default postsRouter;
