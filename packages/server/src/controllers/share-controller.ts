import type { ResourceType } from "@contracts/shared/types/resource-type";
import { BadRequestError } from "../errors/bad-request-error";
import { shareService } from "../services/share-service";
import { asyncHandler } from "../utils/async-handler";

type ShareParams = { id?: string; type?: ResourceType };

export const shareController = {
  shareResource: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as ShareParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type required");

    const { shares } = await shareService.shareResource(resourceId, resourceType);
    const { count, hasUserShared } = await shareService.getResourceSummary(
      resourceId,
      resourceType,
    );

    res.status(201).json({
      success: true,
      message: "Resource shared",
      data: {
        shares,
        count,
        hasUserShared,
      },
    });
  }),

  unshareResource: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as ShareParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type required");

    const { shares } = await shareService.unshareResource(
      resourceId,
      resourceType,
    );

    const { count, hasUserShared } = await shareService.getResourceSummary(
      resourceId,
      resourceType,
    );

    res.json({
      success: true,
      message: "Resource unshared",
      data: {
        shares,
        count,
        hasUserShared,
      },
    });
  }),

  getResourceShares: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as ShareParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type required");

    const shares = await shareService.getResourceShares(resourceId, resourceType);
    const { count, hasUserShared } = await shareService.getResourceSummary(
      resourceId,
      resourceType,
    );

    res.json({
      success: true,
      message: "All shares base on resource id and type",
      data: {
        shares,
        count,
        hasUserShared,
      },
    });
  }),

  getResourceSharesSummary: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as ShareParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type are required");

    const { count, hasUserShared } = await shareService.getResourceSummary(
      resourceId,
      resourceType,
    );

    return res.json({
      success: true,
      data: {
        count,
        hasUserShared,
      },
    });
  }),
};
