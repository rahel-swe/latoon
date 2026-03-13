import { postSchema } from "@contracts/shared/schemas/post-schema";
import type { DateRange } from "@contracts/shared/types/entities-type";
import type { EventStatus, EventType } from "@contracts/shared/types/post-type";
import { BadRequestError } from "../errors/bad-request-error";
import { likeService } from "../services/like-service";
import { postService } from "../services/post-service";
import { saveService } from "../services/save-service";
import { asyncHandler } from "../utils/async-handler";

export type PostFilterQuery = {
  type?: EventType;
  author?: string;
  status?: EventStatus;
  search?: string;
  cursor?: string;
  limit?: number;
  dateRange?: DateRange;
};

export const postController = {
  createPost: asyncHandler(async (req, res) => {
    const result = postSchema.safeParse(req.body);

    if (!result.success) throw new BadRequestError(result.error.message);

    const post = await postService.createPost(result.data);

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: post,
    });
  }),

  getPostsFeed: asyncHandler(async (req, res) => {
    const data = req.query as PostFilterQuery;

    const { posts, nextCursor } = await postService.getPosts(data);

    res.json({
      success: true,
      data: posts,
      pagination: {
        nextCursor,
        hasNextPage: !!nextCursor,
      },
    });
  }),

  getEvents: asyncHandler(async (req, res) => {
    const data = req.query as PostFilterQuery;

    const { eventsData, nextCursor, hasNextPage } =
      await postService.getEvents(data);

    res.json({
      success: true,
      data: eventsData,
      pagination: {
        nextCursor,
        hasNextPage,
      },
    });
  }),

  getPostById: asyncHandler(async (req, res) => {
    const post = await postService.findPostById(req.params.id as string);

    res.json({
      success: true,
      data: post,
    });
  }),

  updatePost: asyncHandler(async (req, res) => {
    const post = await postService.updatePost(
      req.params.id as string,
      req.body,
    );

    res.json({
      success: true,
      message: "Post updated successfully",
      data: post,
    });
  }),

  deletePost: asyncHandler(async (req, res) => {
    const postId = req.params.id as string;

    await Promise.all([
      postService.deletePost(postId),
      likeService.deleteResourceLikes(postId, "post"),
      saveService.deleteResourceSaves(postId, "post"),
    ]);

    res.json({
      success: true,
      message: "Post deleted successfully",
    });
  }),
};
