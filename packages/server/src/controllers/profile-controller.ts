import type { Request, Response, NextFunction } from 'express'
import { User } from '../models/user-model'

// GET /api/profile/me
export const getMyProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id

    const user = await User.findById(userId).select('-password_hash')

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({ success: true, data: user })
  } catch (error) {
    next(error)
  }
}

// PUT /api/profile/me
export const updateMyProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id

    const allowedFields = ['name', 'photo', 'phone', 'email', 'language']
    const updates: any = {}

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field]
      }
    })

    const updatedUser = await User.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true
    }).select('-password_hash')

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser
    })
  } catch (error) {
    next(error)
  }
}

// DELETE /api/profile/me
export const deleteMyAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id

    await User.findByIdAndDelete(userId)

    res.json({
      success: true,
      message: 'Account deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}
