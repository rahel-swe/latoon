import { Router, type Request, type Response } from 'express'

const userRouter = Router()

/**
 * Get logged-in user's extended profile
 * GET /api/users/me
 */
userRouter.get('/me', async (req: Request, res: Response) => {
  // Replace with DB logic to fetch user profile
  res.send({ success: true, message: 'User profile fetched successfully!' })
})

/**
 * Update own profile
 * PUT /api/users/me
 * Body: { name?, phone?, avatar? }
 */
userRouter.put('/me', async (req: Request, res: Response) => {
  // Replace with DB logic to update user profile
  res.send({ success: true, message: 'Profile updated successfully!' })
})

export default userRouter
