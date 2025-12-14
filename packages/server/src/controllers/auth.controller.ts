import type { Request, Response, NextFunction } from 'express'
import { User } from '../models/user'
import { hashPassword, comparePassword } from '../utils/hash'
import { signToken } from '../utils/jwt'

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, phone, password } = req.body

    if (!email && !phone) {
      return res.status(400).json({
        success: false,
        message: 'Email or phone is required'
      })
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { phone }]
    })

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists'
      })
    }

    const password_hash = await hashPassword(password)

    const user = await User.create({
      name,
      email,
      phone,
      password_hash
    })

    const token = signToken({
      id: user._id,
      role: user.role
    })

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, phone, password } = req.body

    const user = await User.findOne({
      $or: [{ email }, { phone }]
    })

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const isMatch = await comparePassword(password, user.password_hash)

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const token = signToken({
      id: user._id,
      role: user.role
    })

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    })
  } catch (error) {
    next(error)
  }
}
