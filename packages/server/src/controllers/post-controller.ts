import type { Request, Response, NextFunction } from 'express';
import { PostModel } from '../models/post-model';

export const postController = {
  // Create a new post
  async createPost(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        postType,
        headline,
        content,
        images,
        mediaVideos,
        compensation,
        locationUrl,
        itemCategory,
      } = req.body;

      if (!postType || !content || !itemCategory) {
        return res.status(400).json({
          success: false,
          message: 'postType, content, and itemCategory are required',
        });
      }

      const post = await PostModel.create({
        postType,
        headline,
        content,
        images,
        videos: mediaVideos,
        compensation,
        locationUrl,
        itemCategory,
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

  // Get feed of posts with filtering, searching, and pagination
  async getPostsFeed(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        postType,
        createdBy,
        itemCategory,
        postStatus,
        search,
        page = '1',
        limit = '10',
      } = req.query;

      const filter: Record<string, any> = {
        ...(postType && { postType }),
        ...(createdBy && { createdBy }),
        ...(itemCategory && { itemCategory }),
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
