import type { Request, Response, NextFunction } from 'express';
import { PostModel } from '../models/post-model';
import { type Post, postSchema } from 'shared';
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

      const {
        type,
        content,
        media,
        compensation,
        locationUrl,
        category,
        status,
      } = result.data as Post;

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
        page = '1',
        limit = '15',
      } = req.query;
      UserModel;

      const filter: Record<string, any> = {
        ...(type && { type }),
        ...(author && { author }),
        ...(category && { category: category }),
        ...(status && { status }),
        ...(search && { $text: { $search: String(search) } }),
      };

      const pageNum = Number(page);
      const limitNum = Number(limit);

      const [posts, total] = await Promise.all([
        PostModel.find(filter)
          .sort({ createdAt: -1 })
          .skip((pageNum - 1) * limitNum)
          .limit(limitNum)
          .populate('author', 'name image'),
        PostModel.countDocuments(filter),
      ]);

      res.json({
        success: true,
        data: posts,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          pages: Math.ceil(total / limitNum),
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
