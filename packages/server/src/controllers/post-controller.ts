import type { Request, Response, NextFunction } from "express";
import { PostModel } from "../models/post-model";
import {
  type EventType,
  type PostFormType,
  type PostStatus,
} from "@contracts/shared/types/post-types";
import { postSchema } from "@contracts/shared/schemas/post-schemas";
import type { AuthenticatedRequest } from "../middleware/auth-middleware";
import { UserModel } from "../models/user-model";
import { postService } from "../services/post-service";
import { likeService } from "../services/like-service";
import type { DateRange } from "@contracts/shared/types/entities-type";

export type PostFilterQuery = {
  type?: EventType;
  author?: string;
  status?: PostStatus;
  search?: string;
  cursor?: string;
  limit?: number;
  dateRange?: DateRange;
};

export const postController = {
  // Create a new post
  async createPost(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const result = postSchema.safeParse(req.body);
      if (!result.success) {
        res.status(400).json({ error: result.error.message });
        return;
      }

      const userId = req.user?.id;
      if (!userId) {
        res.json({ success: false, message: "User id required" });
        return;
      }

      const post = await postService.createPost(result.data, userId);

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

      const posts = await postService.getPosts(data);

      const nextCursor =
        posts.length > 0
          ? posts[posts.length - 1]?.createdAt.toISOString()
          : null;

      res.json({
        success: true,
        data: posts,
        pagination: {
          // limit: data.limit,
          nextCursor,
          hasNextPage: !!nextCursor,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  // Get events
  async getEvents(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.query as PostFilterQuery;

      const posts = await postService.getEvents(data);

      if (!posts) {
        res.status(404).json({ success: false, message: "Post not found" });
        return;
      }

      const nextCursor =
        posts.length > 0
          ? posts[posts.length - 1]?.createdAt.toISOString()
          : null;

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

  async getPostById(req: Request, res: Response, next: NextFunction) {
    try {
      const postId = req.params.id as string;
      if (!postId) {
        res.json({ success: false, message: "Post id required" });
        return;
      }

      const post = await postService.findPostById(postId);
      if (!post) {
        res.status(404).json({ success: false, message: "Post not found" });
        return;
      }

      res.json({ success: true, data: post });
    } catch (error) {
      next(error);
    }
  },

  async updatePost(req: Request, res: Response, next: NextFunction) {
    try {
      const postData: PostFormType = req.body;

      const postId = req.params.id as string;
      if (!postId) {
        res.json({ success: false, message: "Post id required" });
        return;
      }

      const post = await postService.updatePost(postId, postData);
      if (!post) {
        res.status(404).json({ success: false, message: "Post not found" });
        return;
      }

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
      if (!postId) {
        res.json({ success: false, message: "Post id required" });
        return;
      }

      const post = await postService.deletePost(postId);
      if (!post) {
        res.status(404).json({ success: false, message: "Post not found" });
        return;
      }
      await likeService.deletePostLikes(postId);

      res.json({ success: true, message: "Post deleted successfully" });
    } catch (error) {
      next(error);
    }
  },
};
