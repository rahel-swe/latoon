import type { Request, Response, NextFunction } from 'express'
import { Post } from '../models/post'

/**
 * Create a new post
 * POST /api/posts
 */
export const createPost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, content, type, media, latitude, longitude } = req.body

    if (!type || !content) {
      return res.status(400).json({
        success: false,
        message: 'Type and content are required'
      })
    }

    const post = await Post.create({
      type,
      title,
      content,
      media,
      author: (req as any).user.id,
      location:
        latitude && longitude
          ? {
              type: 'Point',
              coordinates: [Number(longitude), Number(latitude)]
            }
          : undefined
    })

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: post
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Get feed of posts
 * GET /api/posts
 */
export const getPostsFeed = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { type, authorId } = req.query
    const filter: any = {}

    if (type) filter.type = type
    if (authorId) filter.author = authorId

    const posts = await Post.find(filter)
      .sort({ createdAt: -1 })
      .populate('author', 'name photo')

    res.json({ success: true, data: posts })
  } catch (error) {
    next(error)
  }
}
