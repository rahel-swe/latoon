import type { Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "../middleware/auth-middleware";
import { saveService } from "../services/save-service";

type SaveParams = { id?: string; type?: string };

export const saveController = {
  async saveResource(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;

      const userId = req.user?.id;

      if (!userId) {
        res.json({ success: false, message: "User id required" });
        return;
      }

      if (!resourceId || !resourceType) {
        res.json({ success: false, message: "Resource id and type required" });
        return;
      }

      await saveService.saveResource(userId, resourceId, resourceType);

      const saves = await saveService.getResourceSaves(
        resourceId,
        resourceType,
      );

      res
        .status(201)
        .json({ success: true, message: "Resource saved", data: saves });
    } catch (err) {
      next(err);
    }
  },

  async unsaveResource(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;
      const userId = req.user?.id;

      if (!userId) {
        res.json({ success: false, message: "User id required" });
        return;
      }

      if (!resourceId || !resourceType) {
        res.json({ success: false, message: "Resource id and type required" });
        return;
      }

      const deleted = await saveService.unsaveResource(
        userId,
        resourceId,
        resourceType,
      );
      if (!deleted) {
        res.status(404).json({ success: false, message: "Save not found" });
        return;
      }

      const saves = await saveService.getResourceSaves(
        resourceId,
        resourceType,
      );

      res.json({
        success: true,
        message: "Resource unsaved",
        data: saves,
      });
    } catch (err) {
      next(err);
    }
  },

  async getResourceSaves(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;

      if (!resourceId || !resourceType) {
        res.json({ success: false, message: "Resource id and type required" });
        return;
      }

      const saves = await saveService.getResourceSaves(
        resourceId,
        resourceType,
      );

      res.json({ success: true, message: "All resources saves", data: saves });
    } catch (err) {
      next(err);
    }
  },
};
