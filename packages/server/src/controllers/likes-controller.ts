import type { Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth-middleware';
import { likeService } from '../services/like-service';

export const likesController = {
  async likePost(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { id: postId }: { id?: string } = req.params;
      const userId = req.user?.id;

      if (!userId) {
        res.json({ success: false, message: 'User id required' });
        return;
      }

      if (!postId) {
        res.json({ success: false, message: 'Post id required' });
        return;
      }

      await likeService.likePost(userId, postId);
      const count = await likeService.countPostLikes(postId);

      res
        .status(201)
        .json({ success: true, message: 'Post liked', likesCount: count });
    } catch (err) {
      next(err);
    }
  },

  async unlikePost(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id: postId }: { id?: string } = req.params;
      const userId = req.user?.id;

      if (!userId) {
        res.json({ success: false, message: 'User id required' });
        return;
      }

      if (!postId) {
        res.json({ success: false, message: 'Post id required' });
        return;
      }

      const deleted = await likeService.unlikePost(userId, postId);
      if (!deleted) {
        return res
          .status(404)
          .json({ success: false, message: 'Like not found' });
      }

      const count = await likeService.countPostLikes(postId);
      res.json({ success: true, message: 'Post unliked', likesCount: count });
    } catch (err) {
      next(err);
    }
  },

  async getPostLikes(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id: postId }: { id?: string } = req.params;

      if (!postId) {
        res.json({ success: false, message: 'Post id required' });
        return;
      }

      const likes = await likeService.getPostLikes(postId);
      res.json({ success: true, data: likes });
    } catch (err) {
      next(err);
    }
  },
};
