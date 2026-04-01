import type { ResourceType } from "@contracts/shared/types/resource-type";
import { BadRequestError } from "../errors/bad-request-error";
import { saveService } from "../services/save-service";
import { asyncHandler } from "../utils/async-handler";
import { likesService } from "../services/likes-service";

type SaveParams = { id?: string; type?: ResourceType };

export const saveController = {
  saveResource: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as SaveParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type required");

    const { saves } = await saveService.saveResource(resourceId, resourceType);

    res
      .status(201)
      .json({ success: true, message: "Resource saved", data: saves });
  }),

  unsaveResource: asyncHandler(async (req, res) => {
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
  }),

  getResourceSaves: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as SaveParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type required");

    const saves = await saveService.getResourceSaves(resourceId, resourceType);

    res.json({
      success: true,
      message: "All saves base on resource id and type",
      data: saves,
    });
  }),

  getResourceSavesEngage: asyncHandler(async (req, res) => {
      const { id: resourceId, type: resourceType } = req.params as SaveParams;
  
      if (!resourceId || !resourceType)
        throw new BadRequestError("Resource id and type are required");
  
      const { count,  hasUserSaved } = await saveService.getResourceEngage(
        resourceId,
        resourceType,
      );
  
      return res.json({
        success: true,
        data: {
          count,
           hasUserSaved,
        },
      });
    })
};
