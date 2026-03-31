import { BadRequestError } from "../errors/bad-request-error";
import { likeService } from "../services/like-service";
import { asyncHandler } from "../utils/async-handler";

type LikeParams = { id?: string; type?: string };

export const likeController = {
  likeResource: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as LikeParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type are required");

    const { likes } = await likeService.likeResource(resourceId, resourceType);

    res
      .status(201)
      .json({ success: true, message: "Resource liked", data: likes });
  }),

  getPostLikesEngage: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as LikeParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type are required");

    const { count, hasUserLiked } = await likeService.getPostLikesEngage(
      resourceId,
      resourceType,
    );

    return res.json({
      success: true,
      data: {
        count,
        hasUserLiked,
      },
    });
  }),

  unlikeResource: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as LikeParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type are required");

    const { likes, result } = await likeService.unlikeResource(
      resourceId,
      resourceType,
    );

    if (!result) throw new BadRequestError("Like not found");

    res.json({
      success: true,
      message: "Resource unliked",
      data: likes,
    });
  }),

  getResourceLikes: asyncHandler(async (req, res) => {
    const { id: resourceId, type: resourceType } = req.params as LikeParams;

    if (!resourceId || !resourceType)
      throw new BadRequestError("Resource id and type are required");

    const likes = await likeService.getResourceLikes(resourceId, resourceType);

    res.json({
      success: true,
      message: "All likes base on resource id and type",
      data: likes,
    });
  }),
};
