import type { Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "../middleware/auth-middleware";
import { likeService } from "../services/like-service";

type LikeParams = { id?: string; type?: string };

export const likeController = {
  async likeResource(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;
      const userId = req.user?.id;

      if (!userId) {
        res.status(401).json({ success: false, message: "User id required" });
        return;
      }

      if (!resourceId || !resourceType) {
        res
          .status(400)
          .json({ success: false, message: "Resource id and type required" });
        return;
      }

      await likeService.likeResource(userId, resourceId, resourceType);

      const likes = await likeService.getResourceLikes(
        resourceId,
        resourceType,
      );

      res
        .status(201)
        .json({ success: true, message: "Resource liked", data: likes });
    } catch (err) {
      next(err);
    }
  },

  async unlikeResource(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;
      const userId = req.user?.id;

      if (!userId) {
        res.status(401).json({ success: false, message: "User id required" });
        return;
      }

      if (!resourceId || !resourceType) {
        res
          .status(400)
          .json({ success: false, message: "Resource id and type required" });
        return;
      }

      const deleted = await likeService.unlikeResource(
        userId,
        resourceId,
        resourceType,
      );

      if (!deleted) {
        res.status(404).json({ success: false, message: "Like not found" });
        return;
      }

      const likes = await likeService.getResourceLikes(
        resourceId,
        resourceType,
      );

      res.json({
        success: true,
        message: "Resource unliked",
        data: likes,
      });
    } catch (err) {
      next(err);
    }
  },

  async getResourceLikes(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;

      if (!resourceId || !resourceType) {
        res
          .status(400)
          .json({ success: false, message: "Resource id and type required" });
        return;
      }

      const likes = await likeService.getResourceLikes(
        resourceId,
        resourceType,
      );

      if (!likes) {
        res.status(404).json({
          success: false,
          message: "Likes not found for this resource",
        });
        return;
      }

      res.json({ success: true, message: "All likes", data: likes });
    } catch (err) {
      next(err);
    }
  },
};
