import type { Request, Response, NextFunction } from 'express'
import ENV from '../config/env.config'

export const protect = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized'
    })
  }

  const token = authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    })
  }

  // ✅ Instead of verifying with JWT, just compare against a known secret
  if (token !== ENV.BETTER_AUTH_SECRET) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    })
  }

  // Attach a simple user object (or skip entirely)
  ;(req as any).user = { id: 'static-user', role: 'admin' }

  next()
}
