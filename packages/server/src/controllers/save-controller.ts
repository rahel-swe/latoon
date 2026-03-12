import type { Request, Response, NextFunction } from "express";
import { saveService } from "../services/save-service";
import { BadRequestError } from "../errors/bad-request-error";

type SaveParams = { id?: string; type?: string };

export const saveController = {
  async saveResource(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;

      if (!resourceId || !resourceType)
        throw new BadRequestError("Resource id and type required");

      const { saves } = await saveService.saveResource(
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

  async unsaveResource(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;

      if (!resourceId || !resourceType)
        throw new BadRequestError("Resource id and type required");

      const { saves } = await saveService.unsaveResource(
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

  async getResourceSaves(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;

      if (!resourceId || !resourceType)
        throw new BadRequestError("Resource id and type required");

      const saves = await saveService.getResourceSaves(
        resourceId,
        resourceType,
      );

      res.json({
        success: true,
        message: "All saves base on resource id and type",
        data: saves,
      });
    } catch (err) {
      next(err);
    }
  },
};
