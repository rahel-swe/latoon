import { Router } from 'express';
import { postController } from '../controllers/posts-controller';
import { Authorize } from '../middleware/auth-middleware';
import { likesController } from '../controllers/likes-controller';

const postsRouter = Router();

// Posts
postsRouter.post('/', Authorize(), postController.createPost);

postsRouter.get('/', postController.getPostsFeed);

postsRouter.get('/:id', Authorize(), postController.getPostById);

postsRouter.put('/:id', Authorize(), postController.updatePost);
postsRouter.delete('/:id', Authorize(), postController.deletePost);

// Likes
postsRouter.post('/:id/likes', Authorize(), likesController.likePost);
// user likes
postsRouter.delete('/:id/likes', Authorize(), likesController.unlikePost);
// user unlikes
postsRouter.get('/:id/likes', Authorize(), likesController.getPostLikes); // optional: list likers

export default postsRouter;
