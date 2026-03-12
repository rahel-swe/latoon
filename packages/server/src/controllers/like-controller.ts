import type { Request, Response, NextFunction } from "express";
import { likeService } from "../services/like-service";
import { AppError } from "../errors/app-error";

type LikeParams = { id?: string; type?: string };

export const likeController = {
  async likeResource(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;

      if (!resourceId || !resourceType) {
        res
          .status(400)
          .json({ success: false, message: "Resource id and type required" });
        return;
      }

      const { likes } = await likeService.likeResource(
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

  async unlikeResource(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;

      if (!resourceId || !resourceType) {
        res
          .status(400)
          .json({ success: false, message: "Resource id and type required" });
        return;
      }

      const { likes, result } = await likeService.unlikeResource(
        resourceId,
        resourceType,
      );

      if (!result) {
        res.status(404).json({ success: false, message: "Like not found" });
        return;
      }

      res.json({
        success: true,
        message: "Resource unliked",
        data: likes,
      });
    } catch (err) {
      next(err);
    }
  },

  async getResourceLikes(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: resourceId, type: resourceType } = req.params as LikeParams;

      if (!resourceId || !resourceType)
        throw new AppError("Resource id and type required", 400);

      const likes = await likeService.getResourceLikes(
        resourceId,
        resourceType,
      );

      res.json({
        success: true,
        message: "All likes base on resource id and type",
        data: likes,
      });
    } catch (err) {
      next(err);
    }
  },
};
