import { Router } from 'express'
import { protect } from '../middleware/auth.middleware'
import { uploadLostFoundImages } from '../middleware/upload.middleware'
import {
  createLostFound,
  getLostFoundList,
  getLostFoundById,
  updateLostFound
} from '../controllers/lostFound.controller'

const lostFoundRouter = Router()

/**
 * Get filtered list of lost/found items
 * GET /api/lost-found?type=&category=&status=
 */
lostFoundRouter.get('/', getLostFoundList)

/**
 * Create a new lost/found post
 * POST /api/lost-found
 * Body: multipart/form-data
 */
lostFoundRouter.post(
  '/',
  protect,
  uploadLostFoundImages.array('images', 5),
  createLostFound
)

/**
 * Get specific item details
 * GET /api/lost-found/:id
 */
lostFoundRouter.get('/:id', getLostFoundById)

/**
 * Update own post (mark as found / close)
 * PUT /api/lost-found/:id
 */
lostFoundRouter.put('/:id', protect, updateLostFound)

export default lostFoundRouter
