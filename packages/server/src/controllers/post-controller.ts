import type { Request, Response, NextFunction } from 'express';
import { PostModel } from '../models/post-model';
import { type Post, postSchema } from 'shared';
import type { AuthenticatedRequest } from '../middleware/auth-middleware';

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
        res.status(400).json({ error: result.error.message });
        return;
      }

      const {
        postType,
        content,
        media,
        compensation,
        locationUrl,
        postCategory,
        postStatus,
      } = result.data as Post;

      if (!postType || !content || !postCategory) {
        return res.status(400).json({
          success: false,
          message: 'postType, content, and postCategory are required',
        });
      }

      const post = await PostModel.create({
        postType,
        content,
        media,
        compensation,
        locationUrl,
        postCategory,
        postStatus,
        createdBy: (req as any).user?.id,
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
        postType,
        createdBy,
        postCategory,
        postStatus,
        search,
        page = '1',
        limit = '10',
      } = req.query;

      const filter: Record<string, any> = {
        ...(postType && { postType }),
        ...(createdBy && { createdBy }),
        ...(postCategory && { postCategory: postCategory }),
        ...(postStatus && { postStatus }),
        ...(search && { $text: { $search: String(search) } }),
      };

      const pageNum = Number(page);
      const limitNum = Number(limit);

      const [posts, total] = await Promise.all([
        PostModel.find(filter)
          .sort({ createdAt: -1 })
          .skip((pageNum - 1) * limitNum)
          .limit(limitNum)
          .populate('createdBy', 'name photo'),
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

  // Get a single post by ID
  async getPostById(req: Request, res: Response, next: NextFunction) {
    try {
      const post = await PostModel.findById(req.params.id).populate(
        'createdBy',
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

  // Update a post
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

  // Delete a post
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
