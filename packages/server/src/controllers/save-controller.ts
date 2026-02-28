import type { Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth-middleware';
import { saveService } from '../services/save-service';

export const saveController = {
  async savePost(req: AuthenticatedRequest, res: Response, next: NextFunction) {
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

      await saveService.savePost(userId, postId);
      const count = await saveService.countPostSaves(postId);

      res
        .status(201)
        .json({ success: true, message: 'Post saved', savesCount: count });
    } catch (err) {
      next(err);
    }
  },

  async unsavePost(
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

      const deleted = await saveService.unsavePost(userId, postId);
      if (!deleted) {
        return res
          .status(404)
          .json({ success: false, message: 'Save not found' });
      }

      const count = await saveService.countPostSaves(postId);
      res.json({ success: true, message: 'Post unsaved', savesCount: count });
    } catch (err) {
      next(err);
    }
  },

  async getPostSaves(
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

      const saves = await saveService.getPostSaves(postId);
      res.json({ success: true, data: saves });
    } catch (err) {
      next(err);
    }
  },
};
