import { Router, type Request, type Response } from 'express'

const userRouter = Router()

/**
 * Get logged-in user's extended profile
 * GET /api/users/me
 */
userRouter.get('/me', async (req: Request, res: Response) => {
  // Example: get user info using req.user.id (after auth middleware)
  res.send({
    success: true,
    message: 'User profile fetched successfully!',
    user: {
      id: '123',
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+123456789'
    }
  })
})

/**
 * Update own profile
 * Body: { name?, phone?, avatar? }
 */
userRouter.put('/me', async (req: Request, res: Response) => {
  // Example: update user profile logic
  res.send({
    success: true,
    message: 'Profile updated successfully!'
  })
})

export default userRouter
