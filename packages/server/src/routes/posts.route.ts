import { Router, type Request, type Response } from 'express'

const postsRouter = Router()

/**
 * Create a help request or public notice
 * POST /api/posts
 * Body: { title, description, type: 'help'|'notice', category?, attachments? }
 */
postsRouter.post('/', async (req: Request, res: Response) => {
  // Replace with DB logic to create a new post
  res.send({ success: true, message: 'Post created successfully!' })
})

/**
 * Get feed of help/notice posts
 * GET /api/posts
 * Query params (optional): type, category, date, userId
 */
postsRouter.get('/', async (req: Request, res: Response) => {
  //Replace with DB logic to fetch posts feed
  res.send({ success: true, message: 'Posts feed fetched successfully!' })
})

export default postsRouter
