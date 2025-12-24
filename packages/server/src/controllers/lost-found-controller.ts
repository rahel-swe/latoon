import type { Request, Response, NextFunction } from 'express'
import { LostFound } from '../models/lostFound'

/**
 * GET /api/lost-found
 */
export const getLostFoundList = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { type, category, status } = req.query

    const filter: any = {}
    if (type) filter.type = type
    if (category) filter.category = category
    if (status) filter.status = status

    const items = await LostFound.find(filter).sort({
      createdAt: -1
    })

    res.json({ success: true, data: items })
  } catch (error) {
    next(error)
  }
}

/**
 * POST /api/lost-found
 */
export const createLostFound = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { type, category, title, description, reward, latitude, longitude } =
      req.body

    if (!type || !category || !title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      })
    }

    // const photos =
    //   (req.files as Express.Multer.File[])?.map(
    //     (file) => `/uploads/lost-found/${file.filename}`
    //   ) || [];

    const item = await LostFound.create({
      type,
      category,
      title,
      description,
      reward,
      // photos,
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
      message: 'Lost & Found post created successfully',
      data: item
    })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/lost-found/:id
 */
export const getLostFoundById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const item = await LostFound.findById(req.params.id)

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      })
    }

    res.json({ success: true, data: item })
  } catch (error) {
    next(error)
  }
}

/**
 * PUT /api/lost-found/:id
 */
export const updateLostFound = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const item = await LostFound.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      })
    }

    res.json({
      success: true,
      message: 'Lost & Found post updated successfully',
      data: item
    })
  } catch (error) {
    next(error)
  }
}
