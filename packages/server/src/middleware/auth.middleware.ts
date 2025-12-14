import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import ENV from '../config/env.config'

export const protect = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized'
    })
  }

  try {
    const token = authHeader.split(' ')[1]

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      })
    }

    const decoded = jwt.verify(token, ENV.BETTER_AUTH_SECRET as string)

    ;(req as any).user = decoded
    next()
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    })
  }
}
