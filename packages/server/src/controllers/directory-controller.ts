import type { Request, Response, NextFunction } from 'express'
import { Directory } from '../models/directory'

/**
 * GET /api/directories
 * Query: type, search, page, limit
 */
export const getDirectories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { type, search } = req.query
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const skip = (page - 1) * limit

    const filter: any = { isActive: true }

    if (type) filter.type = type
    if (search) filter.$text = { $search: String(search) }

    const [data, total] = await Promise.all([
      Directory.find(filter).skip(skip).limit(limit).sort({ name: 1 }),
      Directory.countDocuments(filter)
    ])

    res.json({
      success: true,
      data,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/directories/:id
 */
export const getDirectoryById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const directory = await Directory.findById(req.params.id)

    if (!directory) {
      return res.status(404).json({
        success: false,
        message: 'Directory not found'
      })
    }

    res.json({ success: true, data: directory })
  } catch (error) {
    next(error)
  }
}

/**
 * POST /api/directories
 */
export const createDirectory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const directory = await Directory.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Directory created successfully',
      data: directory
    })
  } catch (error) {
    next(error)
  }
}

/**
 * PUT /api/directories/:id
 */
export const updateDirectory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const directory = await Directory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!directory) {
      return res.status(404).json({
        success: false,
        message: 'Directory not found'
      })
    }

    res.json({
      success: true,
      message: 'Directory updated successfully',
      data: directory
    })
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/directories/:id
 */
export const deleteDirectory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const directory = await Directory.findByIdAndDelete(req.params.id)

    if (!directory) {
      return res.status(404).json({
        success: false,
        message: 'Directory not found'
      })
    }

    res.json({
      success: true,
      message: 'Directory deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}
