import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { createPost, getPostsFeed } from '../controllers/post-controller';

const postsRouter = Router();

/**
 * Create a help request or public notice
 * POST /api/posts
 */
postsRouter.post('/', protect, createPost);

/**
 * Get feed of help/notice posts
 * GET /api/posts
 */
postsRouter.get('/', getPostsFeed);

export default postsRouter;
