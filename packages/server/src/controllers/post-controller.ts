import type { Request, Response, NextFunction } from "express";
import { PostModel } from "../models/post-model";
import {
  type PostFormType,
  type PostStatus,
} from "@contracts/shared/types/post-types";
import { postSchema } from "@contracts/shared/schemas/post-schemas";
import type { AuthenticatedRequest } from "../middleware/auth-middleware";
import { UserModel } from "../models/user-model";
import { postService } from "../services/post-service";
import { likeService } from "../services/like-service";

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
        console.error("Validation failed:", req.body);
        res.status(400).json({ error: result.error.message });
        return;
      }

      const userId = req.user?.id;
      if (!userId) {
        res.json({ success: false, message: "User id required" });
        return;
      }

      const postData = result.data;

      // just for connecting with user
      new UserModel();
      const post = await postService.createPost(postData, userId);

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
      const { type, author, status, search, cursor, limit = "9" } = req.query;

      const filter: Record<string, any> = {
        ...(type && { type }),
        ...(author && { author }),
        ...(status && { status }),
      };

      let projection: Record<string, any> = {};
      let sort: Record<string, any> = { createdAt: -1 };

      if (search) {
        const searchStr = String(search).trim();

        if (searchStr.length < 7) {
          // Regex search → no textScore
          filter.content = { $regex: searchStr, $options: "i" };
        } else {
          // Full-text search → include textScore
          filter.$text = { $search: searchStr };
          projection = { score: { $meta: "textScore" } };
          sort = { score: { $meta: "textScore" }, createdAt: -1 };
        }
      }

      const limitNum = Number(limit);

      if (cursor) filter.createdAt = { $lt: new Date(cursor as string) };

      const posts = await postService.findPosts(
        filter,
        projection,
        sort,
        limitNum,
      );

      const nextCursor =
        posts.length > 0
          ? posts[posts.length - 1]?.createdAt.toISOString()
          : null;

      res.json({
        success: true,
        data: posts,
        pagination: {
          limit: limitNum,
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
