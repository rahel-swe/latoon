import { Router, type Request, type Response } from 'express'

const authRouter = Router()

/**
 * Register
 * Body: { name, email, password, phone }
 */
authRouter.post('/register', async (req: Request, res: Response) => {
  res.send({ success: true, message: 'User registered successfully!' })
})

/**
 * Login
 * Body: { email, password }
 */
authRouter.post('/login', async (req: Request, res: Response) => {
  res.send({ success: true, message: 'User logged in successfully!' })
})

/**
 * Refresh Token
 * Body: { refreshToken }
 */
authRouter.post('/refresh', (req: Request, res: Response) => {
  res.send({ success: true, message: 'Access token refreshed!' })
})

/**
 * Logout
 */
authRouter.post('/logout', (req: Request, res: Response) => {
  res.send({ success: true, message: 'User logged out successfully!' })
})

/**
 * Forgot Password
 * Body: { email }
 */
authRouter.post('/forgot-password', (req: Request, res: Response) => {
  res.send({ success: true, message: 'Password reset link sent to email!' })
})

/**
 * Reset Password
 * Body: { token, newPassword }
 */
authRouter.post('/reset-password', (req: Request, res: Response) => {
  res.send({ success: true, message: 'Password reset successful!' })
})

export default authRouter
