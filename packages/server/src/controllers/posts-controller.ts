import type { Request, Response, NextFunction } from 'express';
import { PostModel } from '../models/post-model';
import { type Post, postSchema, type PostStatus } from 'shared';
import type { AuthenticatedRequest } from '../middleware/auth-middleware';
import { UserModel } from '../models/user-model';

export const postController = {
  // Create a new post
  async createPost(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const result = postSchema.safeParse(req.body);

      if (!result.success) {
        console.error('Validation failed:', req.body);
        res.status(400).json({ error: result.error.message });
        return;
      }

      // just for connecting
      new UserModel();

      const {
        type,
        content,
        media,
        compensation,
        locationUrl,
        category,
        status,
      } = result.data;

      const post = await PostModel.create({
        type,
        content,
        media,
        compensation,
        locationUrl,
        category,
        status,
        author: req.user?.id,
      });

      res.status(201).json({
        success: true,
        message: 'Post created successfully',
        data: post,
      });
    } catch (error) {
      next(error);
    }
  },

  async getPostsFeed(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        type,
        author,
        category,
        status,
        search,
        cursor,
        limit = '9',
      } = req.query;

      const filter: Record<string, any> = {
        ...(type && { type }),
        ...(author && { author }),
        ...(category && { category }),
        ...(status && { status }),
        ...(search && { $text: { $search: String(search) } }),
      };

      const limitNum = Number(limit);

      // If cursor exists, only fetch posts older than that timestamp
      if (cursor) filter.createdAt = { $lt: new Date(cursor as string) };

      const posts = await PostModel.find(filter)
        .sort({ createdAt: -1 })
        .limit(limitNum)
        .populate('author', 'name image');

      // Next cursor is the createdAt of the last post in this batch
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
      const post = await PostModel.findById(req.params.id).populate(
        'author',
        'name photo'
      );
      if (!post) {
        return res
          .status(404)
          .json({ success: false, message: 'Post not found' });
      }
      res.json({ success: true, data: post });
    } catch (error) {
      next(error);
    }
  },

  async updatePost(req: Request, res: Response, next: NextFunction) {
    try {
      const post = await PostModel.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!post) {
        return res
          .status(404)
          .json({ success: false, message: 'Post not found' });
      }

      res.json({
        success: true,
        message: 'Post updated successfully',
        data: post,
      });
    } catch (error) {
      next(error);
    }
  },

  async deletePost(req: Request, res: Response, next: NextFunction) {
    try {
      const post = await PostModel.findByIdAndDelete(req.params.id);

      if (!post) {
        return res
          .status(404)
          .json({ success: false, message: 'Post not found' });
      }
      res.json({ success: true, message: 'Post deleted successfully' });
    } catch (error) {
      next(error);
    }
  },
};
