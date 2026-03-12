import type { Request, Response, NextFunction } from "express";
import { postSchema } from "@contracts/shared/schemas/post-schema";
import { postService } from "../services/post-service";
import { AppError } from "../errors/app-error";
import { likeService } from "../services/like-service";
import { saveService } from "../services/save-service";
import type { DateRange } from "@contracts/shared/types/entities-type";
import type { EventType, EventStatus } from "@contracts/shared/types/post-type";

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
  async createPost(req: Request, res: Response, next: NextFunction) {
    try {
      const result = postSchema.safeParse(req.body);

      if (!result.success) {
        throw new AppError(result.error.message, 400);
      }

      const post = await postService.createPost(result.data);

      res.status(201).json({
        success: true,
        message: "Post created successfully",
        data: post,
      });
    } catch (error) {
      next(error);
    }
  },

  async getPostsFeed(req: Request, res: Response, next: NextFunction) {
    try {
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
    } catch (error) {
      next(error);
    }
  },

  async getEvents(req: Request, res: Response, next: NextFunction) {
    try {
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
    } catch (error) {
      next(error);
    }
  },

  async getPostById(req: Request, res: Response, next: NextFunction) {
    try {
      const post = await postService.findPostById(req.params.id as string);

      res.json({
        success: true,
        data: post,
      });
    } catch (error) {
      next(error);
    }
  },

  async updatePost(req: Request, res: Response, next: NextFunction) {
    try {
      const post = await postService.updatePost(
        req.params.id as string,
        req.body,
      );

      res.json({
        success: true,
        message: "Post updated successfully",
        data: post,
      });
    } catch (error) {
      next(error);
    }
  },

  async deletePost(req: Request, res: Response, next: NextFunction) {
    try {
      const postId = req.params.id as string;

      await postService.deletePost(postId);

      await likeService.deleteResourceLikes(postId, "post");
      await saveService.deleteResourceSaves(postId, "post");

      res.json({
        success: true,
        message: "Post deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  },
};
